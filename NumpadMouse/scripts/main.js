export function setup(ctx) {
  const w = window, doc = w.document
  const keys = new Set(['NumpadAdd', 'NumpadEnter', 'NumpadSubtract'])
  const pressed = new Set(), off = []
  let x, y, held, buttons = 0
  function listen(type, fn) {
    w.addEventListener(type, fn, true)
    off.push(() => w.removeEventListener(type, fn, true))
  }
  function track(e) {
    if (!e.isTrusted) return
    x = e.clientX
    y = e.clientY
    buttons = e.buttons
    // Cocos derives the drag button from the current mousemove bitmask.
    if (held && e.target === held && e.type === 'mousemove' && !(buttons & 4))
      Object.defineProperty(e, 'buttons', {value: buttons | 4, configurable:true})
  }
  function send(canvas, type, key, deltaY) {
    const rect = canvas.getBoundingClientRect()
    const options = {view:w, bubbles:true, cancelable:true,
      clientX:x ?? rect.left + rect.width / 2, clientY:y ?? rect.top + rect.height / 2,
      button:deltaY ? 0 : 1, buttons:buttons | (held ? 4 : 0),
      shiftKey:key?.shiftKey, ctrlKey:key?.ctrlKey, altKey:key?.altKey, metaKey:key?.metaKey}
    canvas.dispatchEvent(deltaY ? new w.WheelEvent(type, {...options, deltaY})
                                : new w.MouseEvent(type, options))
  }
  function release(e) {
    const canvas = held
    held = null
    if (canvas && !(buttons & 4)) send(canvas, 'mouseup', e)
  }
  // Use the same hovered square as UIInGame.onMouseScroll.
  function trackGroup() {
    try {
      const engine = ctx.unsafe.engine ?? ctx.engine
      const rail = engine.getSystemModule('chunks:///_virtual/Mouse.ts')?.Mouse?.mouseInLnC?.rail
      if (rail?.carts?.length) return rail.group?.length ? rail.group[0] : rail
    } catch { /* Ordinary scrolling remains available before the board loads. */ }
  }
  let direction, timer, timed
  function stopScroll() {
    if (timer != null) w.clearTimeout(timer)
    timer = direction = null
    timed = false
  }
  function scroll(canvas, e) {
    const code = e.code
    const step = () => send(canvas, 'wheel', e, code === 'NumpadAdd' ? -120 : 120)
    if (e.repeat) {
      if (direction === code && !timed) step()
      return
    }
    stopScroll()
    direction = code
    const group = trackGroup()
    timed = !!group
    step()
    if (!group || direction !== code) return
    function tick() {
      if (direction !== code || !pressed.has(code)) return
      if (doc.hidden || !canvas.isConnected || trackGroup() !== group ||
          ![canvas,doc.body,doc.documentElement].includes(doc.activeElement)) {
        stopScroll()
        return
      }
      step()
      if (direction === code) timer = w.setTimeout(tick, 80)
    }
    timer = w.setTimeout(tick, 120)
  }
  function reset() {
    stopScroll()
    pressed.clear()
    release()
    buttons = 0
  }
  function handle(e) {
    const code = e.code
    if (!keys.has(code)) return
    const canvas = doc.querySelector('#GameCanvas')
    if (e.type === 'keyup') {
      if (!pressed.delete(code)) return
      if (direction === code) stopScroll()
      if (code === 'NumpadSubtract') release(e)
    } else {
      if (!canvas || e.isComposing || doc.hidden ||
          ![canvas,doc.body,doc.documentElement,doc,w].includes(e.target) ||
          e.target?.isContentEditable) return
      if (e.repeat && !pressed.has(code)) return
      pressed.add(code)
      if (code === 'NumpadSubtract') {
        if (!held && !e.repeat && !(buttons & 4)) {
          held = canvas
          send(canvas, 'mousedown', e)
        }
      } else scroll(canvas, e)
    }
    e.preventDefault()
    e.stopImmediatePropagation()
  }
  for (const type of ['mousemove','mousedown','mouseup','wheel']) listen(type, track)
  listen('mouseout', e => { if (timed && e.target?.id === 'GameCanvas') stopScroll() })
  listen('keydown', handle)
  listen('keyup', handle)
  listen('blur', e => { if (e.target === w || e.target === held) reset() })
  listen('visibilitychange', () => { if (doc.hidden) reset() })
  ctx.events.onDispose(() => { off.forEach(remove => remove()); reset() })
}
