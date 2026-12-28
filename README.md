# PVZ2GE 小键盘滚轮

用笔记本触控板把指针移到目标上，再用小键盘滚动或按下鼠标中键。适合没有鼠标滚轮、带独立数字键区的电脑。

[下载最新版](https://github.com/LeonIdris/PVZ2GE-NumpadMouse/releases/latest)

| 小键盘按键 | 操作 |
| --- | --- |
| 加号 + | 向上滚动 |
| 回车 Enter | 向下滚动 |
| 减号 − | 按下鼠标中键，松键释放。按住时可以滑动触控板拖动 |

主键盘回车不受影响，原来的鼠标和触控板也可以照常使用。

## 安装

1. 在 Releases 的 Assets 中下载 **NumpadMouse-0.3.0.zip**，跳过 GitHub 自动生成的 Source code 压缩包。
2. 在 PVZ2GE 的 GP-Next 模组管理器中导入 ZIP，启用「小键盘滚轮」和 JS Modding。模组需要受信任脚本权限。
3. 按游戏提示应用更改。如已运行相同功能的 AutoHotkey 脚本，请先退出脚本，避免重复滚动。

## 移动矿车

指针放在有矿车的轨道上，轻点一次滚动一格，快速连点可以逐格调整。按住时先滚动一次，120 毫秒后开始连续滚动，此后约每 80 毫秒一次。松键停止，按相反方向会立即换向。

其他位置沿用系统的键盘重复速度。矿车能否移动仍由游戏判断。

## English

Move the pointer with your touchpad. Use **Numpad +** to scroll up, **Numpad Enter** to scroll down, and hold **Numpad −** for the middle mouse button. The main Enter key is unchanged.

Download the NumpadMouse ZIP from [Releases](https://github.com/LeonIdris/PVZ2GE-NumpadMouse/releases/latest), import it into GP-Next and enable the mod with trusted JS Modding. Stop any equivalent AutoHotkey script first.

Over a track with a minecart, hold a scroll key to repeat after 120 ms and then every 80 ms. Elsewhere the system repeat rate applies.
