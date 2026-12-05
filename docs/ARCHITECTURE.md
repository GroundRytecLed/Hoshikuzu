# Hoshikuzu 实现说明

## 分层

```
bootstrap.js   ← 首帧前决定 data-theme / data-theme-mode / data-lang
tokens.css     ← 所有颜色、字体、间距、网格；昼间 + 夜间两套
layout.css     ← 版式骨架
components.css ← 滑条、取色、色板、小窗、分隔条
responsive.css ← 断点与 PC 分栏
hoshikuzu.js   ← 单实例应用（状态 + 采样 + 渲染 + 交互 + 导出）
standalone.js  ← 独立部署时的收尾判断
```

`hoshikuzu.js` 是一个 IIFE，内部状态只有一个 `state` 对象；对外只暴露导出能力，不改全局。文件按 `<script>` 顺序加载，**顺序不可调换**：`bootstrap.js` 必须在任何样式之前同步执行，否则首屏会闪白。

## 主题

颜色全部走 CSS 变量，变量只定义在 `:root` 与 `html[data-theme="dark"]` 两处：

| 变量 | 昼间 | 夜间 |
| --- | --- | --- |
| `--paper` | `#f5fafd` | `#0b151a` |
| `--ink` | `#14232c` | `#e8f2f8` |
| `--accent` | `#7ba9c1` | `#7ba9c1` |
| `--stage` | `#0b151a` | `#050a0e` |

画布底色选「跟随主题」时，JS 读的是 `getComputedStyle(documentElement).getPropertyValue("--paper")`，所以**改 `--paper` 就能同时改页面与画布**，不需要再动 JS。

主题来源优先级：`?theme=` > `localStorage.ps-theme-mode` > `auto`（跟随 `prefers-color-scheme`）。
语言同理：`?lang=en` > `localStorage.ps-lang` > `zh`。

## 采样管线

1. **定尺**：长边上限 720，保持比例；透明 PNG 走 alpha 通道，不透明图走底色推断。
2. **去背**：统计四周边框像素的均值与标准差，逐通道给自适应容差；`flat()` 只清平顺区，避免沿主体边缘向内渗。
3. **色阶**：主体内部直方图取 5% / 95% 分位做拉伸（`toneLo / toneHi`），跨度不足 36 时两端各放宽 18，避免整体偏灰或偏白。
4. **结构场**：梯度幅值 `edge`（以 97% 分位 `edgeRef` 归一化）+ 高通 `|gray − blur|`（5×5 可分离模糊），加权成 `structure`。
5. **铺点**：两段泊松——先随机铺底托住体积，再按 `亮度 + 结构` 排序加密亮面与细节；剪影边界与内部强边另取两类轮廓点。
6. **成图**：每个点画「小亮核 + 柔光晕」两层，尺寸随亮度 `t^0.85` 放大，暗部不消失、亮部不过曝。

采样是一次性同步完成的（720×960 / 6000 点约 100–180 ms）。**不要改回 `setTimeout` 分片**：后台标签页会被节流，采样永远走不完，界面会卡在「采样中」。

## 交互

- 指针（鼠标或手指）按下后计时，停留越久扰动半径越大；离开后粒子自行回落。
- 滑条：`pointerdown` 时鼠标直接跳到点击位置；触摸端要累计 8px 水平位移且方向为横向才接管，否则交还页面滚动。

## 导出契约

`field.js` 导出五个全局量：

| 变量 | 含义 |
| --- | --- |
| `PF_W` / `PF_H` | 画布宽高（CSS 像素） |
| `PF_DETAIL` | `[x, y, size, alpha]` × N |
| `PF_CONTOUR` | `[x, y, size, alpha]` × N |
| `PF_SETTINGS` | 当时的参数快照（密度、边缘、底色等） |

站点渲染器只读前四个，粒子颜色由宿主决定；`field.js` 自带一个 `draw()`，颜色取 `PF_SETTINGS.color`。

## 改动注意

- 改过的 CSS / JS 请换文件名或加 `?v=`，否则站点会吃旧缓存。
- 站内嵌入版本是单文件 HTML；本仓库是多文件源码。两者的行为必须保持一致，改一处记得同步另一处。
- 新增 UI 文案时同时补 `zh` 与 `en` 两份字典，否则切语言会露中文。
