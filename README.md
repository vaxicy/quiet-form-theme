<div align="center">

<img src="assets/icon.png" alt="Quiet Form Theme logo — three stacked stone forms" width="160">

# Quiet Form Theme

**A calm stone-neutral VS Code theme in three cuts — Light, Mid and Dark.**

[![Version](https://img.shields.io/badge/version-1.0.0-81786D?style=flat-square)](https://github.com/vaxicy/quiet-form-theme)
[![VS Code](https://img.shields.io/badge/VS%20Code-%5E1.80.0-C2C2C2?style=flat-square&logo=visualstudiocode&logoColor=white)](https://code.visualstudio.com/)
[![Variants](https://img.shields.io/badge/variants-3-6C6C6C?style=flat-square)](#three-cuts)
[![License](https://img.shields.io/badge/license-MIT-D1C5B3?style=flat-square)](LICENSE)
[![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey?style=flat-square)](https://code.visualstudio.com/)
[![GitHub](https://img.shields.io/badge/GitHub-vaxicy%2Fquiet--form--theme-171522?style=flat-square&logo=github)](https://github.com/vaxicy/quiet-form-theme)

[English](#-english) · [简体中文](#-简体中文)

</div>

---

## 🇬🇧 English

**Quiet Form Theme** is a low-saturation stone family for Visual Studio Code. Three
cuts share the same quiet geometry — warm paper, a muted mid stone, and charcoal — so
you can move between daylight and night without changing how your code reads.

<a id="three-cuts"></a>

### Three cuts

| Cut | Editor | Side bar | Status bar | Feel |
|---|---|---|---|---|
| **Light** | warm paper `#F1EBE1` | sand `#D1C5B3` | stone `#D1C5B3` | soft daylight |
| **Mid** | mid stone `#D8D2C7` | grey stone `#C7BFB2` | taupe `#8A8175` | muted afternoon |
| **Dark** | charcoal `#171522` | slate `#292733` | slate `#292733` | quiet night |

### Screenshots

Every screenshot is a real VS Code window running the shipped theme on the same demo project.

#### Light
![Quiet Form Theme Light](store-assets/screenshots/en/screenshot-light.png)

#### Mid
![Quiet Form Theme Mid](store-assets/screenshots/en/screenshot-mid.png)

#### Dark
![Quiet Form Theme Dark](store-assets/screenshots/en/screenshot-dark.png)

### Install

1. Open **Extensions** in VS Code (`Ctrl+Shift+X` / `Cmd+Shift+X`).
2. Search **Quiet Form Theme** and click **Install**.
3. `Ctrl+K Ctrl+T` → pick **Quiet Form Theme Light / Mid / Dark**.

Or install from a VSIX:

```bash
code --install-extension quiet-form-theme-1.0.0.vsix
```

### Set it in settings.json

```jsonc
{
  "workbench.colorTheme": "Quiet Form Theme Mid",

  // optional: move one surface while keeping the cut
  "workbench.colorCustomizations": {
    "statusBar.background": "#8A8175"
  }
}
```

### What's tuned

- **110 hand-placed UI colours** per cut, covering the activity bar, side bar, tabs, panels,
  terminal, widgets, inputs, notifications, diffs and Git decorations.
- **Three real cuts.** Light is warm paper, Mid is a distinct muted stone (not a renamed copy
  of Light), and Dark is charcoal with light slate accents.
- **Quiet syntax.** Comments are italic and low-contrast; strings use muted sage, numbers warm
  amber, types/class names dusty rose, and functions a soft teal. Semantic highlighting is on.
- A matching 16-colour ANSI palette keeps the integrated terminal in the same stone family.

The complete colour tables live in [`themes/`](themes/).

---

## 🇨🇳 简体中文

**Quiet Form Theme** 是一套低饱和的石头中性色 VS Code 主题。三个切面共用同一套安静的几何感——
暖纸、灰石、炭黑——从白天切到夜晚，代码的阅读节奏不变。

### 三个切面

| 切面 | 编辑区 | 侧栏 | 状态栏 | 感觉 |
|---|---|---|---|---|
| **Light** | 暖纸 `#F1EBE1` | 沙石 `#D1C5B3` | 石 `#D1C5B3` | 柔和白昼 |
| **Mid** | 中石 `#D8D2C7` | 灰石 `#C7BFB2` | 灰褐 `#8A8175` | 朦胧午后 |
| **Dark** | 炭黑 `#171522` | 石板 `#292733` | 石板 `#292733` | 安静夜晚 |

### 截图

以下每张都是加载了对应变体的真实 VS Code 窗口，使用同一个 demo 工程。

#### Light
![Quiet Form Theme Light](store-assets/screenshots/en/screenshot-light.png)

#### Mid
![Quiet Form Theme Mid](store-assets/screenshots/en/screenshot-mid.png)

#### Dark
![Quiet Form Theme Dark](store-assets/screenshots/en/screenshot-dark.png)

### 安装

1. 在 VS Code 中打开 **扩展**（`Ctrl+Shift+X` / `Cmd+Shift+X`）。
2. 搜索 **Quiet Form Theme** 并点击 **安装**。
3. `Ctrl+K Ctrl+T` → 选择 **Quiet Form Theme Light / Mid / Dark**。

或使用 VSIX 安装：

```bash
code --install-extension quiet-form-theme-1.0.0.vsix
```

### 在 settings.json 中指定

```jsonc
{
  "workbench.colorTheme": "Quiet Form Theme Mid",

  // 可选：只微调一处，保留切面
  "workbench.colorCustomizations": {
    "statusBar.background": "#8A8175"
  }
}
```

### 调校细节

- 每个切面 **110 个手工设定的 UI 颜色**，覆盖活动栏、侧栏、标签、面板、终端、控件、
  输入框、通知、diff 与 Git 标记。
- **三个真实切面**：Light 是暖纸，Mid 是独立的灰石切面（不是改名的 Light），Dark 是炭黑配浅石板色。
- **安静的语法配色**：注释斜体低对比，字符串灰绿、数字暖琥珀、类型/类玫瑰灰、函数柔青；
  语义高亮已开启。
- 配套 16 色 ANSI 调色板，让集成终端也保持同一套石头感。

完整配色表见 [`themes/`](themes/)。

---

## License

MIT — see [LICENSE](LICENSE).
