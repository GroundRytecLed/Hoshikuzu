# Hoshikuzu / 星屑

把一张肖像照片，拆成一片会呼吸的发光粒子。

单页、零依赖、零构建、不联网：打开 `index.html` 就能用。照片全程留在本机内存里，不会上传到任何服务器。

> Turn a portrait into a field of glowing particles. Pure static, no build step, no network. Your photo never leaves the browser.

---

## 特性 / Features

- **采样成粒子**：按明度、边缘强度与局部细节铺点，主体轮廓单独一类，亮面与细节处自动加密。
- **自动去背**：读取四周边框的底色并自适应容差，白底 / 浅灰底照片可直接用；主体边缘有平顺区守卫，不会渗色。
- **可交互**：鼠标悬停或手指按住会扰动粒子，**停留越久扰动范围越大**；PC 端点击滑条轨道可直接跳值。
- **主题**：昼 / 夜 / 自动，可从主站继承（`localStorage.ps-theme-mode`、`?theme=`、`prefers-color-scheme`）。
- **双语**：中 / 英，可从主站继承（`localStorage.ps-lang`、`?lang=en`）。
- **画布底色**：跟随主题（取当前 `--paper`）/ 固定色 / 透明。
- **导出**：
  - `PNG` — 直接存图；
  - `field.js` — 数据 + 渲染器，粘到站点即可复用；
  - `HTML` — 自带渲染器的独立页面。
- **手机端**：竖向滑动不会误触滑条，只有明确横向拖动才改值；预览小窗可拖动、可缩放。

## 快速开始 / Quick start

```bash
git clone <this-repo> hoshikuzu
cd hoshikuzu
# 直接双击 index.html，或起一个静态服务器：
python -m http.server 8080
```

无需 `npm install`，页面里没有任何外部请求。

## 目录结构 / Structure

```
index.html                 页面骨架（只放结构 + 引用）
src/
  theme/
    tokens.css             设计令牌：纸白/墨/强调蓝、22px 网格、昼间与夜间两套变量
    layout.css             版式：报头、预览台、参数区、页脚、PC 左右分栏
    components.css         元件：自定义滑条、取色、色板、浮动小窗、分隔条
    responsive.css         断点：1100 / 820 / 560 / ≥1000（PC 固定画布 + 独立滚动）
  js/
    bootstrap.js           首帧预置主题与语言（避免闪白），必须在 <head> 同步执行
    hoshikuzu.js           应用主体：采样、渲染、交互、导出
    standalone.js          独立部署时隐藏“返回站点”链接
docs/ARCHITECTURE.md       实现说明：采样管线、导出格式、可改的旋钮
.github/workflows/pages.yml GitHub Pages 自动发布
```

## 参数 / Parameters

| 参数 | 范围 | 默认 | 作用 |
| --- | --- | --- | --- |
| 密度 Density | 200–9000 | 6000 | 粒子总数，越高越细腻 |
| 边缘 Edge | 0–255 | 5 | 轮廓取样阈值，越低轮廓越厚 |
| 轮廓 Contour | 0–100 | 25 | 轮廓点占比 |
| 光斑 Glow | 0–30 | 8 | 粒子外晕强度 |
| 响应 Response | 0–100 | 55 | 指针扰动幅度 |

## 导出格式 / Export

- **field.js**：`PF_W / PF_H / PF_DETAIL / PF_CONTOUR / PF_SETTINGS` 五个全局量 + 一个只依赖 2D canvas 的 `draw()`。站点渲染器只读前四个，颜色由宿主决定。
- **HTML**：单文件、自带渲染器与随色背景，可直接当落地页。
- **PNG**：当前画布的实际像素，含所选底色（透明档导出透明底）。

## GitHub Pages

仓库自带 workflow：推到 `main` 后自动发布根目录。也可以手动在 **Settings → Pages** 选 *Deploy from a branch*（分支 `main`，目录 `/`）。

## 浏览器支持

Chrome / Edge / Safari / Firefox 近两年版本。绘制用到 `canvas 2D`、`pointer events`、`ResizeObserver`；不依赖任何 polyfill。

## 视觉 / Design

Shizuku Grid：纸白 `#f5fafd`、墨 `#14232c`、强调蓝 `#7ba9c1`，22px 竖网格，全方角，1.4px 细线。夜间把同一套变量整体反转。

## 许可 / License

GPL-2.0-only。见 [LICENSE](LICENSE)。

```
Copyright (C) 2026 GroundRLed
This program is free software; you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation; version 2 of the License.
```

分发修改版时请保留版权与许可声明，并以同样许可开放源码。

---

Made for [GroundRLed](https://github.com/) — 星屑落在纸上，也落在屏幕上。
