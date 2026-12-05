/*
  Hoshikuzu / 星屑 · Particle Portrait Studio
  Copyright (C) 2026 GroundRLed

  This file is part of Hoshikuzu, licensed under the GNU General Public
  License, version 2. See LICENSE at the repository root.
  SPDX-License-Identifier: GPL-2.0-only
*/
(function () {
  "use strict";

  /* ---------- 文案 ---------- */
  var DICT = {
    zh: {
      "ui.sub": "Particle Portrait Studio",
      "ui.back": "← 返回站点",
      "ui.theme": "主题",
      "ui.lang": "语言",
      "ui.rail": "拖动调整预览宽度",
      "ui.mini": "预览小窗",
      "theme.light": "昼间",
      "theme.dark": "夜间",
      "theme.auto": "自动",
      "preview.label": "预览",
      "preview.none": "无图片",
      "preview.drop": "拖入一张图",
      "preview.dropSub": "或点击这里选择文件 · PNG / JPG / WebP",
      "preview.static": "默认静止",
      "preview.disturb": "悬停 / 触摸扰动",
      "mini.label": "预览",
      "mini.return": "点击返回",
      "mini.resize": "拖动调整小窗大小",
      "params.label": "参数",
      "status.waiting": "等待图片",
      "status.sampling": "采样中",
      "status.ready": "就绪",
      "status.exported": "已导出",
      "grp.input": "输入",
      "grp.density": "密度",
      "grp.edge": "边缘",
      "grp.contour": "轮廓",
      "grp.glow": "光斑",
      "grp.response": "响应",
      "grp.color": "颜色",
      "hint.file": "PNG / JPG / WebP · 透明底优先；白底会自动去背。",
      "check.ref": "参考图 30%",
      "btn.pick": "选择图片",
      "btn.generate": "生成粒子",
      "btn.data": "导出数据",
      "btn.field": "导出 FIELD.JS",
      "btn.json": "导出 JSON",
      "btn.html": "导出 HTML",
      "btn.png": "导出 PNG",
      "hint.density": "目标点数；实际数量会按轮廓占比略有浮动。",
      "hint.edge": "Sobel 边缘阈值；越小轮廓越多。",
      "hint.contour": "轮廓点占比；其余为明暗层。",
      "hint.glow": "圆形光斑大小；越大越柔，也越容易糊。",
      "hint.response": "推开的力度；按住时间越长，范围越大。",
      "hint.color": "色盘或 RGB 任选其一，预设点一下即用。",
      "hint.hue": "循环速度：数值越大，换色越快。",
      "hint.actions": "导出当前采样数据或含渲染器的文件；PNG 为 2x 透明图。",
      "color.cycle": "循环变色",
      "grp.stage": "画布",
      "stage.auto": "跟随主题",
      "stage.none": "透明",
      "hint.stage": "跟随主题会随昼夜自动换底色；也可取固定色或透明。"
    },
    en: {
      "ui.sub": "Particle Portrait Studio",
      "ui.back": "← Back to site",
      "ui.theme": "Theme",
      "ui.lang": "Language",
      "ui.rail": "Drag to resize the preview",
      "ui.mini": "Preview window",
      "theme.light": "Day",
      "theme.dark": "Night",
      "theme.auto": "Auto",
      "preview.label": "Preview",
      "preview.none": "No image",
      "preview.drop": "Drop an image",
      "preview.dropSub": "or click here to choose · PNG / JPG / WebP",
      "preview.static": "Default: static",
      "preview.disturb": "Hover / touch to disturb",
      "mini.label": "Preview",
      "mini.return": "Click to return",
      "mini.resize": "Drag to resize",
      "params.label": "Parameters",
      "status.waiting": "Waiting for image",
      "status.sampling": "Sampling",
      "status.ready": "Ready",
      "status.exported": "Exported",
      "grp.input": "Input",
      "grp.density": "Density",
      "grp.edge": "Edge",
      "grp.contour": "Contour",
      "grp.glow": "Glow",
      "grp.response": "Response",
      "grp.color": "Color",
      "hint.file": "PNG / JPG / WebP · transparent first; solid backdrops are cut.",
      "check.ref": "Reference 30%",
      "btn.pick": "Choose image",
      "btn.generate": "Generate",
      "btn.data": "Export data",
      "btn.field": "Export FIELD.JS",
      "btn.json": "Export JSON",
      "btn.html": "Export HTML",
      "btn.png": "Export PNG",
      "hint.density": "Target point count; the result drifts with contour share.",
      "hint.edge": "Sobel edge threshold; lower keeps more contour.",
      "hint.contour": "Contour share; the rest is tonal layers.",
      "hint.glow": "Glow sprite size; larger is softer, and easier to smear.",
      "hint.response": "Push strength; hold longer for a wider radius.",
      "hint.color": "Wheel or RGB, either way. Presets apply on click.",
      "hint.hue": "Cycle speed: higher changes hue faster.",
      "hint.actions": "Export sampled data or a renderer file; PNG is 2x transparent.",
      "color.cycle": "Cycle hue",
      "grp.stage": "Canvas",
      "stage.auto": "Follow theme",
      "stage.none": "Transparent",
      "hint.stage": "Follow theme switches with day/night; or pick a fixed colour."
    }
  };

  var root = document.documentElement;
  var lang = root.getAttribute("data-lang") === "en" ? "en" : "zh";

  function T(key) {
    var d = DICT[lang];
    if (d && d[key] != null) return d[key];
    if (DICT.zh[key] != null) return DICT.zh[key];
    return key;
  }

  /* ---------- DOM ---------- */
  var fileInput = document.getElementById("file");
  var pick = document.getElementById("pick");
  var drop = document.getElementById("drop");
  var empty = document.getElementById("empty");
  var canvas = document.getElementById("preview");
  var ctx = canvas.getContext("2d");
  var stageInfo = document.getElementById("stageInfo");
  var fileInfo = document.getElementById("fileInfo");
  var previewSection = document.getElementById("previewSection");
  var refImg = document.getElementById("refImg");
  var refToggle = document.getElementById("refToggle");
  var mini = document.getElementById("mini");
  var miniBar = document.getElementById("miniBar");
  var miniResize = document.getElementById("miniResize");
  var miniCanvas = document.getElementById("miniCanvas");
  var mctx = miniCanvas.getContext("2d");
  var miniInfo = document.getElementById("miniInfo");
  var controlInfo = document.getElementById("controlInfo");
  var generateBtn = document.getElementById("generate");
  var exportDataBtn = document.getElementById("exportData");
  var exportFieldBtn = document.getElementById("exportField");
  var exportJsonBtn = document.getElementById("exportJson");
  var exportHtmlBtn = document.getElementById("exportHtml");
  var exportPngBtn = document.getElementById("exportPng");
  var themeBtn = document.getElementById("themeBtn");
  var themeLabel = document.getElementById("themeLabel");
  var langBtn = document.getElementById("langBtn");
  var langLabel = document.getElementById("langLabel");
  var split = document.getElementById("split");

  var density = document.getElementById("density");
  var edgeInput = document.getElementById("edge");
  var contourInput = document.getElementById("contour");
  var glowInput = document.getElementById("glow");
  var responseInput = document.getElementById("response");
  var hueSpeedInput = document.getElementById("hueSpeed");
  var vDensity = document.getElementById("vDensity");
  var vEdge = document.getElementById("vEdge");
  var vContour = document.getElementById("vContour");
  var vGlow = document.getElementById("vGlow");
  var vResponse = document.getElementById("vResponse");
  var colorPick = document.getElementById("colorPick");
  var cR = document.getElementById("cR");
  var cG = document.getElementById("cG");
  var cB = document.getElementById("cB");
  var swatches = document.getElementById("swatches");
  var cycleToggle = document.getElementById("cycle");

  var state = {
    density: 6000,
    edge: 5,
    contour: 25,
    glow: 8,
    response: 55,
    color: "#dcebf3",
    cycle: false,
    hueSpeed: 35,
    stage: "auto"
  };

  var hasImage = false;
  var busy = false;
  var pending = false;
  var miniShown = false;
  var W = 600;
  var H = 894;
  var srcCanvas = document.createElement("canvas");
  var sctx = srcCanvas.getContext("2d", { willReadFrequently: true });
  var imgData = null;
  var mask = null;
  var gray = null;
  var edge = null;
  var blur = null;
  var edgeMax = 1;
  var edgeRef = 1;
  var toneLo = 0;
  var toneHi = 255;
  var subject = { left: 0, right: 600, top: 0, bottom: 894, cx: 300, cy: 447 };
  var detail = [];
  var contour = [];
  var cutMode = "";

  var hx = new Float32Array(0);
  var hy = new Float32Array(0);
  var px = new Float32Array(0);
  var py = new Float32Array(0);
  var vx = new Float32Array(0);
  var vy = new Float32Array(0);
  var lum = new Uint8Array(0);
  var kind = new Uint8Array(0);
  var boost = new Float32Array(0);
  var N = 0;
  var sampleSerial = 0;
  var lastSampleMs = 0;
  var sampleSpacing = 9;
  var sampleError = "";
  var refUrl = "";
  var ranges = [];

  var sprite = document.createElement("canvas");
  sprite.width = sprite.height = 96;
  var spctx = sprite.getContext("2d");
  var coreSprite = document.createElement("canvas");
  coreSprite.width = coreSprite.height = 64;
  var cpctx = coreSprite.getContext("2d");
  var spriteKey = "";

  /* ---------- 主题：昼 / 夜 / 自动，继承主站 ps-theme-mode ---------- */
  var THEME_KEY = "ps-theme-mode";
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var themeMode = root.getAttribute("data-theme-mode") || "auto";

  function resolveTheme(m) {
    return m === "auto" ? (mq && mq.matches ? "dark" : "light") : m;
  }
  function paintTheme(m) {
    root.setAttribute("data-theme", resolveTheme(m));
    root.setAttribute("data-theme-mode", m);
    themeLabel.textContent = T("theme." + m);
    /* 画布底色跟随主题时，切昼夜要立即重绘 */
    if (state.stage === "auto") {
      balanceInk();
      paintStage();
      draw();
    }
  }

  /* ---------- 画布底色：auto 直接取当前主题的纸色，hex 固定，none 透明 ---------- */
  function paperColor() {
    var css = window.getComputedStyle(root).getPropertyValue("--paper");
    return normHex((css || "").trim() || "#f5fafd");
  }

  /* ---------- 画布底色：auto 随主题，hex 固定，none 透明 ---------- */
  function stageColor() {
    if (state.stage === "none") return null;
    if (state.stage === "auto") return paperColor();
    return state.stage;
  }
  function setThemeMode(m, persist) {
    if (m !== "light" && m !== "dark" && m !== "auto") m = "auto";
    themeMode = m;
    paintTheme(m);
    if (persist !== false) { try { localStorage.setItem(THEME_KEY, m); } catch (e) {} }
  }
  function cycleTheme() {
    setThemeMode(themeMode === "light" ? "dark" : (themeMode === "dark" ? "auto" : "light"));
  }

  /* ---------- 语言：继承主站 ps-lang ---------- */
  var LANG_KEY = "ps-lang";
  var statusKey = "status.waiting";
  var statusArg = "";

  function refreshStatus() {
    var t = T(statusKey);
    controlInfo.textContent = statusArg ? t + " / " + statusArg : t;
  }
  function setStatus(key, arg) {
    statusKey = key;
    statusArg = arg || "";
    refreshStatus();
  }

  function applyI18n() {
    root.setAttribute("lang", lang === "en" ? "en" : "zh-CN");
    root.setAttribute("data-lang", lang);
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute("data-i18n");
      nodes[i].textContent = T(k);
    }
    nodes = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < nodes.length; j++) {
      nodes[j].setAttribute("aria-label", T(nodes[j].getAttribute("data-i18n-aria")));
    }
    nodes = document.querySelectorAll("[data-i18n-title]");
    for (var q = 0; q < nodes.length; q++) {
      nodes[q].setAttribute("title", T(nodes[q].getAttribute("data-i18n-title")));
    }
    langLabel.textContent = lang === "en" ? "中文" : "EN";
    themeLabel.textContent = T("theme." + themeMode);
    refreshStatus();
    stageInfo.textContent = hasImage ? stageText() : T("preview.none");
  }
  function setLang(next, persist) {
    lang = next === "en" ? "en" : "zh";
    if (persist !== false) { try { localStorage.setItem(LANG_KEY, lang); } catch (e) {} }
    applyI18n();
    updateMiniInfo();
  }

  /* ---------- 颜色 ---------- */
  function normHex(h) {
    h = String(h || "").replace("#", "");
    if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    if (!/^[0-9a-fA-F]{6}$/.test(h)) return "#dcebf3";
    return "#" + h.toLowerCase();
  }
  function hexToRgb(hex) {
    hex = normHex(hex);
    return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
  }
  function rgbToHex(r, g, b) {
    function p(n) { n = Math.max(0, Math.min(255, Math.round(+n || 0))); return (n < 16 ? "0" : "") + n.toString(16); }
    return "#" + p(r) + p(g) + p(b);
  }
  function hexToHsl(hex) {
    var rgb = hexToRgb(hex), r = rgb[0] / 255, g = rgb[1] / 255, b = rgb[2] / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2, d = mx - mn;
    if (d) {
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      if (mx === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (mx === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
    }
    return { h: h, s: s * 100, l: l * 100 };
  }

  function currentHue() {
    var hsl = hexToHsl(state.color);
    if (!state.cycle) return hsl.h;
    var period = 60 - (state.hueSpeed / 100) * 56;
    var shift = ((performance.now() / 1000) % period) / period * 360;
    return (hsl.h + shift) % 360;
  }

  var spriteHue = -999;
  function buildSprite() {
    var hsl = hexToHsl(state.color);
    var hue = currentHue();
    var key = hsl.s.toFixed(0) + "|" + hsl.l.toFixed(0);
    if (Math.abs(hue - spriteHue) < 1.2 && key === spriteKey) return;
    spriteHue = hue;
    spriteKey = key;
    var h = hue, s = hsl.s, l = hsl.l;
    spctx.clearRect(0, 0, 96, 96);
    var g = spctx.createRadialGradient(48, 48, 0, 48, 48, 48);
    g.addColorStop(0, "hsla(" + h + "," + s + "%," + l + "%,1)");
    g.addColorStop(0.10, "hsla(" + h + "," + s + "%," + l + "%,.90)");
    g.addColorStop(0.26, "hsla(" + h + "," + s + "%," + l + "%,.45)");
    g.addColorStop(0.50, "hsla(" + h + "," + s + "%," + l + "%,.12)");
    g.addColorStop(0.78, "hsla(" + h + "," + s + "%," + l + "%,.02)");
    g.addColorStop(1, "hsla(" + h + "," + s + "%," + l + "%,0)");
    spctx.fillStyle = g;
    spctx.fillRect(0, 0, 96, 96);

    cpctx.clearRect(0, 0, 64, 64);
    var g2 = cpctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g2.addColorStop(0, "hsla(" + h + "," + s + "%," + l + "%,1)");
    g2.addColorStop(0.32, "hsla(" + h + "," + s + "%," + l + "%,.92)");
    g2.addColorStop(0.55, "hsla(" + h + "," + s + "%," + l + "%,.46)");
    g2.addColorStop(0.80, "hsla(" + h + "," + s + "%," + l + "%,.08)");
    g2.addColorStop(1, "hsla(" + h + "," + s + "%," + l + "%,0)");
    cpctx.fillStyle = g2;
    cpctx.fillRect(0, 0, 64, 64);
  }

  function setColor(hex, fromInputs) {
    state.color = normHex(hex);
    var rgb = hexToRgb(state.color);
    if (!fromInputs) {
      colorPick.value = state.color;
      cR.value = rgb[0];
      cG.value = rgb[1];
      cB.value = rgb[2];
    }
    var sw = swatches.querySelectorAll(".swatch");
    for (var i = 0; i < sw.length; i++) {
      sw[i].setAttribute("aria-checked", sw[i].getAttribute("data-color") === state.color ? "true" : "false");
    }
    buildSprite();
    draw();
  }

  function syncColorFromNumbers() {
    var hex = rgbToHex(cR.value, cG.value, cB.value);
    colorPick.value = hex;
    state.color = hex;
    var sw = swatches.querySelectorAll(".swatch");
    for (var i = 0; i < sw.length; i++) {
      sw[i].setAttribute("aria-checked", sw[i].getAttribute("data-color") === hex ? "true" : "false");
    }
    buildSprite();
    draw();
  }

  /* ---------- 滑条（手势版）：只有横向拖动才改值 ---------- */
  function tuneRange(el) {
    var wrap = el.parentNode;
    if (!wrap || !wrap.classList.contains("range")) return;
    var line = document.createElement("div"); line.className = "range__line";
    var fill = document.createElement("div"); fill.className = "range__fill";
    var knob = document.createElement("div"); knob.className = "range__knob";
    wrap.appendChild(line); wrap.appendChild(fill); wrap.appendChild(knob);

    function lo() { return +el.min || 0; }
    function hi() { return +el.max || 100; }
    function paint() {
      var a = lo(), b = hi();
      var p = b > a ? ((+el.value - a) / (b - a)) * 100 : 0;
      p = Math.max(0, Math.min(100, p));
      fill.style.width = p + "%";
      knob.style.left = "calc(" + p + "% + " + (6 - 0.12 * p) + "px)";
      wrap.classList.toggle("is-off", !!el.disabled);
    }
    el.addEventListener("input", paint);
    el.addEventListener("change", paint);
    el.__paint = paint;

    function valueAt(e) {
      var r = wrap.getBoundingClientRect();
      if (!r.width) return +el.value;
      var t = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      return Math.round(lo() + t * (hi() - lo()));
    }
    function setValue(v) {
      if (String(el.value) !== String(v)) {
        el.value = v;
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }

    var down = false, pid = null, sx = 0, sy = 0, decided = false;
    wrap.addEventListener("pointerdown", function (e) {
      if (el.disabled) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      down = true; pid = e.pointerId; sx = e.clientX; sy = e.clientY;
      /* 鼠标：按下即跳到点击位置（PC 端可点轨道）；触摸：仍走 8px 阈值，避免页面滑动误触 */
      if (e.pointerType === "mouse") {
        decided = true;
        e.preventDefault();
        try { wrap.setPointerCapture(e.pointerId); } catch (err) {}
        try { el.focus({ preventScroll: true }); } catch (err2) {}
        setValue(valueAt(e));
        return;
      }
      decided = false;
    });
    wrap.addEventListener("pointermove", function (e) {
      if (!down || e.pointerId !== pid) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (!decided) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        decided = true;
        if (Math.abs(dx) < Math.abs(dy)) { down = false; return; } /* 竖向：交给页面滚动 */
        try { wrap.setPointerCapture(e.pointerId); } catch (err) {}
      }
      e.preventDefault();
      setValue(valueAt(e));
    });
    function stop(e) {
      if (e && pid !== null && e.pointerId !== pid) return;
      down = false; pid = null;
    }
    wrap.addEventListener("pointerup", stop);
    wrap.addEventListener("pointercancel", stop);
    wrap.addEventListener("lostpointercapture", stop);
    el.addEventListener("keydown", function () { setTimeout(paint, 0); });
    paint();
    ranges.push(el);
  }

  /* ---------- 工具 ---------- */
  function bytes(n) {
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(0) + " KB";
    return (n / 1024 / 1024).toFixed(1) + " MB";
  }

  function isPC() { return window.matchMedia("(min-width: 1000px)").matches; }

  function updateButtons() {
    var on = hasImage && !busy;
    generateBtn.disabled = !on;
    exportDataBtn.disabled = !on;
    exportFieldBtn.disabled = !on;
    exportJsonBtn.disabled = !on;
    exportHtmlBtn.disabled = !on;
    exportPngBtn.disabled = !on;
    density.disabled = !hasImage;
    edgeInput.disabled = !hasImage;
    contourInput.disabled = !hasImage;
    glowInput.disabled = !hasImage;
    responseInput.disabled = !hasImage;
    hueSpeedInput.disabled = !state.cycle;
    for (var i = 0; i < ranges.length; i++) if (ranges[i].__paint) ranges[i].__paint();
  }

  function setBusy(value, text) {
    busy = value;
    updateButtons();
    if (text) setStatus(text);
  }

  function stageText() {
    return W + " × " + H + " / " + cutMode + " / " + N + " pts";
  }

  function fitCanvas() {
    if (!hasImage || !canvas.width || !canvas.height) return;
    var cs = window.getComputedStyle(drop);
    var padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    var padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    var availW = Math.max(1, drop.clientWidth - padX);
    var availH = Math.max(1, drop.clientHeight - padY);
    var r = Math.min(availW / canvas.width, availH / canvas.height, 1);
    canvas.style.width = Math.round(canvas.width * r) + "px";
    canvas.style.height = Math.round(canvas.height * r) + "px";
    if (refImg) {
      refImg.style.width = canvas.style.width;
      refImg.style.height = canvas.style.height;
    }
  }

  function updateMiniInfo() {
    if (!hasImage) { miniInfo.textContent = "—"; return; }
    miniInfo.textContent = W + " × " + H;
  }

  function updateMini() {
    if (!hasImage) return;
    var w = miniCanvas.clientWidth || 160;
    var h = miniCanvas.clientHeight || 140;
    miniCanvas.width = Math.max(1, Math.round(w));
    miniCanvas.height = Math.max(1, Math.round(h));
    mctx.clearRect(0, 0, miniCanvas.width, miniCanvas.height);
    var s = Math.min(miniCanvas.width / W, miniCanvas.height / H);
    var dw = W * s, dh = H * s;
    mctx.drawImage(canvas, (miniCanvas.width - dw) / 2, (miniCanvas.height - dh) / 2, dw, dh);
    updateMiniInfo();
  }

  function onScroll() {
    if (isPC()) {
      if (miniShown) {
        miniShown = false;
        mini.classList.remove("is-on");
        mini.setAttribute("aria-hidden", "true");
      }
      return;
    }
    var show = hasImage && previewSection.getBoundingClientRect().top < 40;
    if (show && !miniShown) {
      miniShown = true;
      mini.classList.add("is-on");
      mini.setAttribute("aria-hidden", "false");
      updateMini();
    } else if (!show && miniShown) {
      miniShown = false;
      mini.classList.remove("is-on");
      mini.setAttribute("aria-hidden", "true");
    }
  }

  /* ---------- 图像 / 采样 ---------- */
  function buildMask(data) {
    var n = W * H;
    var m = new Uint8Array(n);
    m.fill(1);
    var i, a = 0;
    var hasAlpha = false;
    for (i = 0; i < n; i++) {
      if (data[i * 4 + 3] < 248) { hasAlpha = true; break; }
    }

    if (hasAlpha) {
      for (i = 0; i < n; i++) {
        m[i] = data[i * 4 + 3] > 16 ? 1 : 0;
        if (m[i]) a++;
      }
      if (a < n * 0.01) {
        m.fill(1);
        return { mask: m, mode: "NO CUT" };
      }
      return { mask: m, mode: "ALPHA" };
    }

    /* 背景色：统计四周边框的均值与波动，容差随背景渐变自适应 */
    var cr = 0, cg = 0, cb = 0, c = 0;
    var sr = 0, sg = 0, sb = 0;
    var edgeIdx = [];
    for (i = 0; i < W; i++) { edgeIdx.push(i); edgeIdx.push((H - 1) * W + i); }
    for (i = 1; i < H - 1; i++) { edgeIdx.push(i * W); edgeIdx.push(i * W + W - 1); }
    for (var e = 0; e < edgeIdx.length; e++) {
      var j2 = edgeIdx[e] * 4;
      cr += data[j2]; cg += data[j2 + 1]; cb += data[j2 + 2]; c++;
    }
    cr /= c; cg /= c; cb /= c;
    for (var e2 = 0; e2 < edgeIdx.length; e2++) {
      var j3 = edgeIdx[e2] * 4;
      var dr = data[j3] - cr, dg = data[j3 + 1] - cg, db = data[j3 + 2] - cb;
      sr += dr * dr; sg += dg * dg; sb += db * db;
    }
    sr = Math.sqrt(sr / c); sg = Math.sqrt(sg / c); sb = Math.sqrt(sb / c);
    function tolOf(stdV) { return Math.max(24, Math.min(86, stdV * 3.2 + 18)); }
    var tolR = tolOf(sr), tolG = tolOf(sg), tolB = tolOf(sb);
    var seen = new Uint8Array(n);
    var stack = new Int32Array(n);
    var sp = 0;

    function near(idx) {
      var q = idx * 4;
      return Math.abs(data[q] - cr) < tolR &&
             Math.abs(data[q + 1] - cg) < tolG &&
             Math.abs(data[q + 2] - cb) < tolB;
    }

    /* 只填充“平顺”的背景，避免沿着主体边缘渗进去 */
    function flat(idx) {
      var q = idx * 4;
      var l0 = 0.299 * data[q] + 0.587 * data[q + 1] + 0.114 * data[q + 2];
      var lx = idx % W, ly = (idx / W) | 0;
      if (lx > 0) { var a1 = (idx - 1) * 4; if (Math.abs(0.299 * data[a1] + 0.587 * data[a1 + 1] + 0.114 * data[a1 + 2] - l0) > 44) return false; }
      if (lx < W - 1) { var a2 = (idx + 1) * 4; if (Math.abs(0.299 * data[a2] + 0.587 * data[a2 + 1] + 0.114 * data[a2 + 2] - l0) > 44) return false; }
      if (ly > 0) { var a3 = (idx - W) * 4; if (Math.abs(0.299 * data[a3] + 0.587 * data[a3 + 1] + 0.114 * data[a3 + 2] - l0) > 44) return false; }
      if (ly < H - 1) { var a4 = (idx + W) * 4; if (Math.abs(0.299 * data[a4] + 0.587 * data[a4 + 1] + 0.114 * data[a4 + 2] - l0) > 44) return false; }
      return true;
    }

    function push(idx) {
      if (!seen[idx] && near(idx) && flat(idx)) {
        seen[idx] = 1;
        stack[sp++] = idx;
      }
    }

    var x, y;
    for (x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
    for (y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }

    while (sp > 0) {
      var idx = stack[--sp];
      m[idx] = 0;
      x = idx % W;
      y = (idx / W) | 0;
      if (x > 0) push(idx - 1);
      if (x < W - 1) push(idx + 1);
      if (y > 0) push(idx - W);
      if (y < H - 1) push(idx + W);
    }

    for (i = 0; i < n; i++) if (m[i]) a++;
    if (a < n * 0.02) {
      m.fill(1);
      return { mask: m, mode: "NO CUT" };
    }
    return { mask: m, mode: "WHITE CUT" };
  }

  function computeFields() {
    var n = W * H;
    gray = new Float32Array(n);
    edge = new Float32Array(n);
    var i, j;
    edgeMax = 1;
    var left = W, right = 0, top = H, bottom = 0;
    var rowCount = new Uint16Array(H);
    var data = imgData.data;
    for (i = 0; i < n; i++) {
      if (!mask[i]) continue;
      var bx = i % W, by = (i / W) | 0;
      if (bx < left) left = bx;
      if (bx > right) right = bx;
      if (by < top) top = by;
      if (by > bottom) bottom = by;
      rowCount[by]++;
      j = i * 4;
      gray[i] = 0.299 * data[j] + 0.587 * data[j + 1] + 0.114 * data[j + 2];
    }

    for (var y = 1; y < H - 1; y++) {
      for (var x = 1; x < W - 1; x++) {
        i = y * W + x;
        if (!mask[i]) continue;
        var gx = -gray[i - W - 1] - 2 * gray[i - W] - gray[i - W + 1]
               + gray[i + W - 1] + 2 * gray[i + W] + gray[i + W + 1];
        var gy = -gray[i - W - 1] - 2 * gray[i - 1] - gray[i + W - 1]
               + gray[i - W + 1] + 2 * gray[i + 1] + gray[i + W + 1];
        edge[i] = Math.sqrt(gx * gx + gy * gy);
        if (edge[i] > edgeMax) edgeMax = edge[i];
      }
    }
    if (left > right) { left = 0; right = W - 1; top = 0; bottom = H - 1; }
    var mainTop = top;
    for (var ry = top; ry <= bottom; ry++) {
      if (rowCount[ry] > Math.max(10, (right - left) * .10)) { mainTop = ry; break; }
    }
    subject = { left: left, right: right, top: mainTop, bottom: bottom,
      cx: (left + right) * .5, cy: (top + bottom) * .5 };

    /* 明度分布：按主体内部直方图取 5% / 95% 做自动色阶，避免整体偏灰或偏白 */
    var hist = new Uint32Array(256), total = 0;
    for (i = 0; i < n; i++) {
      if (!mask[i]) continue;
      hist[Math.max(0, Math.min(255, gray[i] | 0))]++;
      total++;
    }
    var accCount = 0, lo = 0, hi = 255;
    for (i = 0; i < 256; i++) {
      accCount += hist[i];
      if (!lo && accCount >= total * .05) lo = i;
      if (accCount >= total * .95) { hi = i; break; }
    }
    if (hi - lo < 36) { lo = Math.max(0, lo - 18); hi = Math.min(255, hi + 18); }
    toneLo = lo; toneHi = Math.max(lo + 24, hi);

    /* 边缘强度：用 97% 分位做归一化基准，防止一根强边缘压掉全部细节 */
    var eHist = new Uint32Array(256), eTotal = 0;
    for (i = 0; i < n; i++) {
      if (!mask[i]) continue;
      eHist[Math.min(255, (edge[i] * 255 / (edgeMax || 1)) | 0)]++;
      eTotal++;
    }
    var eAcc = 0, refBin = 255;
    for (i = 0; i < 256; i++) {
      eAcc += eHist[i];
      if (eAcc >= eTotal * .97) { refBin = i; break; }
    }
    edgeRef = Math.max(6, edgeMax * refBin / 255);

    /* 低频明度场（5×5 均值），用于计算局部起伏（高通） */
    blur = new Float32Array(n);
    var tmpB = new Float32Array(n);
    var radius = 2;
    for (var by2 = 0; by2 < H; by2++) {
      var rowSum = 0, rowIdx = by2 * W;
      for (var bx2 = -radius; bx2 <= radius; bx2++) rowSum += gray[rowIdx + Math.max(0, Math.min(W - 1, bx2))];
      tmpB[rowIdx] = rowSum / (radius * 2 + 1);
      for (var bx3 = 1; bx3 < W; bx3++) {
        rowSum += gray[rowIdx + Math.min(W - 1, bx3 + radius)] - gray[rowIdx + Math.max(0, bx3 - radius - 1)];
        tmpB[rowIdx + bx3] = rowSum / (radius * 2 + 1);
      }
    }
    for (var bx4 = 0; bx4 < W; bx4++) {
      var colSum = 0;
      for (var by3 = -radius; by3 <= radius; by3++) colSum += tmpB[Math.max(0, Math.min(H - 1, by3)) * W + bx4];
      blur[bx4] = colSum / (radius * 2 + 1);
      for (var by4 = 1; by4 < H; by4++) {
        colSum += tmpB[Math.min(H - 1, by4 + radius) * W + bx4] - tmpB[Math.max(0, by4 - radius - 1) * W + bx4];
        blur[by4 * W + bx4] = colSum / (radius * 2 + 1);
      }
    }
  }

  function toneOf(l) {
    var t = (l - toneLo) / (toneHi - toneLo);
    t = t < 0 ? 0 : (t > 1 ? 1 : t);
    return Math.round(255 * Math.pow(t, .92));
  }

  function makeRandom(seed) {
    return function () {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function shuffle(arr, rnd) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = (rnd() * (i + 1)) | 0;
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function poisson(points, minD, limit) {
    if (limit <= 0) return [];
    var cell = Math.max(4, minD);
    var cols = Math.ceil(W / cell);
    var rows = Math.ceil(H / cell);
    var buckets = new Array(cols * rows);
    for (var i = 0; i < buckets.length; i++) buckets[i] = [];
    var out = [];

    for (var p = 0; p < points.length; p++) {
      if (out.length >= limit) break;
      var pt = points[p];
      var sp = minD * (1 - Math.min(.40, (pt[3] || 0) * .40));
      var d2 = sp * sp;
      var cx = Math.floor(pt[0] / cell);
      var cy = Math.floor(pt[1] / cell);
      var ok = true;
      for (var oy = -1; oy <= 1 && ok; oy++) {
        for (var ox = -1; ox <= 1 && ok; ox++) {
          var gx = cx + ox;
          var gy = cy + oy;
          if (gx < 0 || gy < 0 || gx >= cols || gy >= rows) continue;
          var list = buckets[gy * cols + gx];
          for (var k = 0; k < list.length; k++) {
            var dx = list[k][0] - pt[0];
            var dy = list[k][1] - pt[1];
            if (dx * dx + dy * dy < d2) { ok = false; break; }
          }
        }
      }
      if (ok) {
        buckets[Math.max(0, Math.min(rows - 1, cy)) * cols + Math.max(0, Math.min(cols - 1, cx))].push(pt);
        out.push(pt);
      }
    }
    return out;
  }

  function newGrid(cell) {
    var cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
    var buckets = new Array(cols * rows);
    for (var b = 0; b < buckets.length; b++) buckets[b] = [];
    return { cell: cell, cols: cols, rows: rows, buckets: buckets };
  }

  function poissonAdd(points, minD, limit, out, grid) {
    if (limit <= 0) return out;
    if (!grid) grid = newGrid(Math.max(4, minD * 1.05));
    var cell = grid.cell, cols = grid.cols, rows = grid.rows, buckets = grid.buckets;
    if (out === undefined) out = [];

    for (var p = 0; p < points.length; p++) {
      if (out.length >= limit) break;
      var pt = points[p];
      var sp = minD * (1 - Math.min(.52, (pt[3] || 0) * .52));
      var d2 = sp * sp;
      var cx = Math.floor(pt[0] / cell);
      var cy = Math.floor(pt[1] / cell);
      var ok = true;
      for (var oy = -1; oy <= 1 && ok; oy++) {
        for (var ox = -1; ox <= 1 && ok; ox++) {
          var gx = cx + ox;
          var gy = cy + oy;
          if (gx < 0 || gy < 0 || gx >= cols || gy >= rows) continue;
          var list = buckets[gy * cols + gx];
          for (var k = 0; k < list.length; k++) {
            var dx = list[k][0] - pt[0];
            var dy = list[k][1] - pt[1];
            if (dx * dx + dy * dy < d2) { ok = false; break; }
          }
        }
      }
      if (ok) {
        buckets[Math.max(0, Math.min(rows - 1, cy)) * cols + Math.max(0, Math.min(cols - 1, cx))].push(pt);
        out.push(pt);
      }
    }
    return out;
  }

  function poisson(points, minD, limit) {
    if (limit <= 0) return [];
    return poissonAdd(points, minD, limit, [], null);
  }

  /* 结构强度：0 = 平顺区域，1 = 高频细节 */
  function structureAt(i) {
    var e = edge[i] / edgeRef;
    if (e > 1) e = 1;
    var hp = Math.abs(gray[i] - blur[i]) / 34;
    if (hp > 1) hp = 1;
    return Math.min(1, e * .62 + hp * .38);
  }

  function sampleAsync(done) {
    var serial = ++sampleSerial;
    var target = Math.max(120, Math.round(state.density));
    var contourTarget = Math.max(0, Math.round(target * state.contour / 100));
    var cut = Math.max(.03, Math.min(.9, state.edge * 4 / 255));
    var all = [], edgeB = [], edgeI = [], fg = 0, step = 2;
    var jitter = makeRandom(20261205);
    var started = performance.now();
    var x, y, i, boundary, tone, st, eN, fill, prio, jx, jy;
    try {
      /* 同步扫描：不做时间片切分，避免后台节流导致“一直采样中” */
      for (y = 1; y < H - 1; y += step) {
        for (x = 1; x < W - 1; x += step) {
          i = y * W + x;
          if (!mask[i]) continue;
          fg++;
          boundary = (!mask[i - 1] || !mask[i + 1] || !mask[i - W] || !mask[i + W]) ? 1 : 0;
          tone = toneOf(gray[i]);
          st = structureAt(i);
          eN = Math.min(1, edge[i] / edgeRef);
          fill = .42 * st + .58 * (tone / 255);
          prio = st * .85 + boundary * .15;
          jx = Math.max(1, Math.min(W - 2, x + (jitter() - .5) * 2.8));
          jy = Math.max(1, Math.min(H - 2, y + (jitter() - .5) * 2.8));
          all.push([jx, jy, tone, Math.min(1, fill), prio, prio + jitter() * .2]);
          if (boundary || eN >= cut) {
            var cl = boundary ? Math.max(150, tone) : Math.min(255, Math.max(140, tone * .88 + 42));
            var ce = [x, y, Math.round(cl), Math.min(1, eN * .7 + boundary * .5), eN + boundary * .3, 0];
            if (boundary) edgeB.push(ce); else edgeI.push(ce);
          }
        }
      }

      var area = Math.max(1, fg * step * step);
      var dBase = Math.max(4.0, Math.min(26, Math.sqrt(area / target)));
      var rnd = makeRandom(20261205);

      /* 先铺底：随机顺序，保证整块主体都有粒子（托住明暗体积） */
      var bodyList = shuffle(all.slice(), rnd);
      /* 再加密：明暗与结构决定补点顺序，亮面和细节处更密 */
      var detailList = all.slice().sort(function (a, b) { return b[5] - a[5]; });

      var grid = newGrid(Math.max(4, dBase * 1.05));
      var out = [];
      poissonAdd(bodyList, dBase, Math.round(target * .62), out, grid);
      poissonAdd(detailList, Math.max(2.6, dBase * .58), target - out.length, out, grid);

      edgeI.sort(function (a, b) { return b[4] - a[4]; });
      contour = poisson(edgeB, Math.max(2.4, dBase * .40), Math.round(contourTarget * .55));
      contour = contour.concat(poisson(edgeI, Math.max(2.2, dBase * .36), contourTarget - contour.length));

      var tries = 0;
      while (out.length < target * .80 && tries < 3) {
        dBase *= .82;
        out = [];
        grid = newGrid(Math.max(4, dBase * 1.05));
        poissonAdd(bodyList, dBase, Math.round(target * .62), out, grid);
        poissonAdd(detailList, Math.max(2.6, dBase * .58), target - out.length, out, grid);
        tries++;
      }
      sampleSpacing = dBase;
      detail = out;
      lastSampleMs = performance.now() - started;
    } catch (err) {
      sampleError = (err && err.message) || String(err);
      if (window.console) console.error("sample failed", err);
      busy = false;
      updateButtons();
      stageInfo.textContent = "采样失败: " + sampleError;
      return;
    }
    sampleError = "";
    done(serial);
  }

  function resetParticles() {
    for (var i = 0; i < N; i++) {
      px[i] = hx[i];
      py[i] = hy[i];
      vx[i] = 0;
      vy[i] = 0;
    }
  }

  function buildParticles() {
    N = detail.length + contour.length;
    hx = new Float32Array(N);
    hy = new Float32Array(N);
    px = new Float32Array(N);
    py = new Float32Array(N);
    vx = new Float32Array(N);
    vy = new Float32Array(N);
    lum = new Uint8Array(N);
    kind = new Uint8Array(N);
    boost = new Float32Array(N);

    var i, p, j;
    for (i = 0; i < detail.length; i++) {
      p = detail[i];
      hx[i] = p[0]; hy[i] = p[1];
      px[i] = p[0]; py[i] = p[1];
      lum[i] = p[2];
      boost[i] = p[3] || 0;
      kind[i] = 0;
    }
    for (i = 0; i < contour.length; i++) {
      p = contour[i];
      j = detail.length + i;
      hx[j] = p[0]; hy[j] = p[1];
      px[j] = p[0]; py[j] = p[1];
      lum[j] = p[2];
      boost[j] = p[3] || 0;
      kind[j] = 1;
    }
  }

  /* 画布底色同步到预览容器，避免白色画布嵌在深色舞台里 */
  function paintStageFrame(bg) {
    var box = document.querySelector(".preview");
    if (box) {
      box.style.background = bg || "transparent";
      /* 浅底时把条栏与空态文案换成墨色，否则白字压在白底上看不见 */
      box.setAttribute("data-stage-tone", bg && relLum(bg) > 0.55 ? "light" : "dark");
    }
    if (typeof mini !== "undefined" && mini) {
      mini.style.background = bg || "";
      mini.setAttribute("data-stage-tone", bg && relLum(bg) > 0.55 ? "light" : "dark");
    }
  }

  function draw() {
    buildSprite();
    ctx.clearRect(0, 0, W, H);
    var bg = stageColor();
    if (bg) {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
    }
    paintStageFrame(bg);
    if (!N) return;
    var k = W / 600;
    var gf = Math.max(0.3, Math.min(2.4, state.glow / 8));
    var glowOn = state.glow > 0;

    for (var i = 0; i < detail.length; i++) {
      var t = lum[i] / 255;
      var jit = 0.94 + 0.12 * Math.abs(Math.sin(i * 78.233 + 1.7));
      var local = boost[i] || 0;
      var cs = (2.2 + 2.4 * Math.pow(t, .85) + 1.2 * local) * k * jit;
      var ca = (0.55 + 0.40 * Math.pow(t, .55)) * (0.9 + 0.1 * jit);
      var hs = cs * 2.2;
      var ha = (0.05 + 0.07 * t) * (0.85 + 0.15 * jit);
      if (glowOn) {
        ctx.globalAlpha = ha * Math.max(0.7, Math.min(2.0, gf));
        ctx.drawImage(sprite, px[i] - hs / 2, py[i] - hs / 2, hs, hs);
      }
      ctx.globalAlpha = ca;
      ctx.drawImage(coreSprite, px[i] - cs / 2, py[i] - cs / 2, cs, cs);
    }

    for (var q = 0; q < contour.length; q++) {
      var idx = detail.length + q;
      var f = 0.9 + 0.1 * Math.sin(q * 12.9898);
      var localC = boost[idx] || 0;
      var c = (1.8 + 1.6 * localC) * k * f;
      var h = c * 2.6 + 1.2 * k;
      if (glowOn) {
        ctx.globalAlpha = (0.06 + 0.07 * localC);
        ctx.drawImage(sprite, px[idx] - h / 2, py[idx] - h / 2, h, h);
      }
      ctx.globalAlpha = (0.55 + 0.33 * localC);
      ctx.drawImage(sprite, px[idx] - c / 2, py[idx] - c / 2, c, c);
    }
    ctx.globalAlpha = 1;

    if (miniShown) updateMini();
  }

  function regenerate() {
    if (!hasImage) return;
    if (busy) { pending = true; return; }
    stop();
    setBusy(true, "status.sampling");
    stageInfo.textContent = T("status.sampling");
    setTimeout(function () {
      var guard = setTimeout(function () {
        if (!busy) return;
        busy = false;
        pending = false;
        updateButtons();
        stageInfo.textContent = "采样超时 · 请换图或重试";
        setStatus("status.ready", "timeout");
      }, 8000);
      sampleAsync(function (serial) {
        clearTimeout(guard);
        if (serial !== sampleSerial) return;
        try {
          buildParticles();
          resetParticles();
          canvas.width = W;
          canvas.height = H;
          fitCanvas();
          balanceInk();
          draw();
          setStatus("status.ready", N + " pts / " + Math.round(lastSampleMs) + " ms");
        } catch (err) {
          if (window.console) console.error("render failed", err);
          setStatus("status.ready", "ERR " + ((err && err.message) || err));
        } finally {
          busy = false;
          updateButtons();
          stageInfo.textContent = stageText();
          if (state.cycle) start();
          if (pending) {
            pending = false;
            regenerate();
          }
        }
      });
    }, 0);
  }

  /* ---------- 交互：停留越久扰动越大 ---------- */
  var pointer = { x: 0, y: 0, on: false, down: false, touch: false };
  var dwell = 0;
  var running = false;
  var raf = 0;
  var last = 0;
  var acc = 0;

  function track(e) {
    var r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) {
      pointer.on = false;
      pointer.down = false;
      if (dwell > 0) start();
      return;
    }
    pointer.x = (e.clientX - r.left) * (W / r.width);
    pointer.y = (e.clientY - r.top) * (H / r.height);
    pointer.on = true;
    pointer.down = (e.buttons & 1) === 1;
    start();
  }

  function release() {
    pointer.down = false;
    if (pointer.touch) pointer.on = false;
    start();
  }

  function step() {
    var touchK = pointer.touch ? 1.15 : 1;
    if (pointer.on && pointer.down) dwell = Math.min(1, dwell + 0.011);
    else dwell = Math.max(0, dwell - 0.028);

    var baseR = 140 * (W / 600) * touchK;
    var R = baseR * (1 + dwell * 1.35);
    var R2 = R * R;
    var force = 2.2 * (state.response / 55) * (1 + dwell * 0.85);
    var spring = 0.02;
    var damp = 0.9;
    var max = 7;
    for (var i = 0; i < N; i++) {
      vx[i] += (hx[i] - px[i]) * spring;
      vy[i] += (hy[i] - py[i]) * spring;
      if (pointer.on) {
        var dx = px[i] - pointer.x;
        var dy = py[i] - pointer.y;
        var d2 = dx * dx + dy * dy;
        if (d2 < R2 && d2 > 0.01) {
          var d = Math.sqrt(d2);
          var f = (1 - d / R) * force;
          vx[i] += dx / d * f;
          vy[i] += dy / d * f;
        }
      }
      vx[i] *= damp;
      vy[i] *= damp;
      if (vx[i] > max) vx[i] = max; else if (vx[i] < -max) vx[i] = -max;
      if (vy[i] > max) vy[i] = max; else if (vy[i] < -max) vy[i] = -max;
      px[i] += vx[i];
      py[i] += vy[i];
    }
  }

  function settled() {
    if (state.cycle) return false;
    if (dwell > 0.002 || (pointer.on && pointer.down)) return false;
    for (var i = 0; i < N; i++) {
      if (Math.abs(vx[i]) > 0.04 || Math.abs(vy[i]) > 0.04) return false;
      if (!pointer.on && (Math.abs(px[i] - hx[i]) > 0.2 || Math.abs(py[i] - hy[i]) > 0.2)) return false;
    }
    return true;
  }

  function frame(now) {
    if (!running) return;
    var dt = Math.min(50, now - last);
    last = now;
    acc += dt;
    var steps = 0;
    while (acc >= 16.667 && steps < 3) {
      step();
      acc -= 16.667;
      steps++;
    }
    draw();
    if (settled()) { running = false; return; }
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (running || !hasImage || !N || document.hidden) return;
    running = true;
    last = performance.now() - 20;
    acc = 16.667;
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  /* ---------- 载入图片 ---------- */
  function processImage(img, file, originalW, originalH) {
    var maxW = 720;
    var maxH = 1200;
    var scale = Math.min(maxW / originalW, maxH / originalH, 1);
    W = Math.max(1, Math.round(originalW * scale));
    H = Math.max(1, Math.round(originalH * scale));

    srcCanvas.width = W;
    srcCanvas.height = H;
    sctx.clearRect(0, 0, W, H);
    sctx.drawImage(img, 0, 0, W, H);
    imgData = sctx.getImageData(0, 0, W, H);
    var cut = buildMask(imgData.data);
    mask = cut.mask;
    cutMode = cut.mode;
    var rc = document.createElement("canvas");
    rc.width = W; rc.height = H;
    var rctx = rc.getContext("2d");
    var rim = rctx.createImageData(W, H);
    rim.data.set(imgData.data);
    for (var ri = 0; ri < W * H; ri++) {
      if (!mask[ri]) rim.data[ri * 4 + 3] = 0;
    }
    rctx.putImageData(rim, 0, 0);
    rc.toBlob(function (blob) {
      if (!blob) return;
      if (refUrl) URL.revokeObjectURL(refUrl);
      refUrl = URL.createObjectURL(blob);
      refImg.src = refUrl;
      refImg.classList.toggle("is-on", refToggle.checked);
    }, "image/png");

    computeFields();

    canvas.width = W;
    canvas.height = H;
    hasImage = true;
    empty.hidden = true;
    canvas.classList.add("is-on");
    fitCanvas();
    updateButtons();
    stageInfo.textContent = stageText();
    fileInfo.textContent = file.name + " / " + originalW + " × " + originalH + " / " + bytes(file.size);
    regenerate();
    onScroll();
  }

  function loadFile(file) {
    if (!file || !/^image\//.test(file.type)) return;
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function () {
      processImage(img, file, img.naturalWidth, img.naturalHeight);
      URL.revokeObjectURL(url);
    };
    img.onerror = function () {
      stageInfo.textContent = "READ ERROR";
      URL.revokeObjectURL(url);
    };
    img.src = url;
    stageInfo.textContent = "READING";
  }

  /* ---------- 导出 ---------- */
  function download(name, blob) {
    var a = document.createElement("a");
    var url = URL.createObjectURL(blob);
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function settingsObject() {
    return {
      density: state.density,
      edge: state.edge,
      contour: state.contour,
      glow: state.glow,
      response: state.response,
      color: state.color,
      cycle: state.cycle,
      hueSpeed: state.hueSpeed,
      stage: state.stage === "auto" ? (stageColor() || "none") : state.stage
    };
  }

  function exportData() {
    if (!hasImage || busy) return;
    var d = detail.map(function (p) { return [p[0], p[1], p[2], +(+p[3] || 0).toFixed(3)]; });
    var c = contour.map(function (p) { return [p[0], p[1], p[2], +(+p[3] || 0).toFixed(3)]; });
    var text = "/* Hoshikuzu / 星屑 · " + new Date().toISOString() + " */\n" +
      "var PF_W=" + W + ", PF_H=" + H + ";\n" +
      "var PF_DETAIL=" + JSON.stringify(d) + ";\n" +
      "var PF_CONTOUR=" + JSON.stringify(c) + ";\n" +
      "var PF_SETTINGS=" + JSON.stringify(settingsObject()) + ";\n";
    download("hoshikuzu-data.js", new Blob([text], { type: "text/javascript" }));
    setStatus("status.exported", "data.js");
  }

  function rendererSource() {
    var d = detail.map(function (p) { return [p[0], p[1], p[2], +(+p[3] || 0).toFixed(3)]; });
    var c = contour.map(function (p) { return [p[0], p[1], p[2], +(+p[3] || 0).toFixed(3)]; });
    var lines = [];
    lines.push("/* Hoshikuzu field renderer / generated " + new Date().toISOString() + " */");
    lines.push("var PF_W=" + W + ", PF_H=" + H + ";");
    lines.push("var PF_DETAIL=" + JSON.stringify(d) + ";");
    lines.push("var PF_CONTOUR=" + JSON.stringify(c) + ";");
    lines.push("var PF_SETTINGS=" + JSON.stringify(settingsObject()) + ";");
    lines.push("(function(){\"use strict\";");
    lines.push("var cv=document.getElementById('aboutField')||document.getElementById('particleField');");
    lines.push("if(!cv||!cv.getContext)return;var ctx=cv.getContext('2d');if(!ctx)return;");
    lines.push("var W=PF_W,H=PF_H,D=PF_DETAIL||[],C=PF_CONTOUR||[],N=D.length+C.length;");
    lines.push("cv.width=W;cv.height=H;");
    lines.push("var hx=new Float32Array(N),hy=new Float32Array(N),px=new Float32Array(N),py=new Float32Array(N);");
    lines.push("var vx=new Float32Array(N),vy=new Float32Array(N),lum=new Uint8Array(N),kind=new Uint8Array(N),boost=new Float32Array(N),i,p,j;");
    lines.push("for(i=0;i<D.length;i++){p=D[i];hx[i]=px[i]=p[0];hy[i]=py[i]=p[1];lum[i]=p[2]||160;boost[i]=p[3]||0}");
    lines.push("for(i=0;i<C.length;i++){p=C[i];j=D.length+i;hx[j]=px[j]=p[0];hy[j]=py[j]=p[1];lum[j]=p[2]||230;boost[j]=p[3]||0;kind[j]=1}");
    lines.push("var S=PF_SETTINGS||{},base=S.color||'#e8f2f8',cycle=!!S.cycle;");
    lines.push("var period=60-((typeof S.hueSpeed==='number'?S.hueSpeed:35)/100)*56;");
    lines.push("function H2(h){h=String(h||'').replace('#','');if(h.length===3){h=h.charAt(0)+h.charAt(0)+h.charAt(1)+h.charAt(1)+h.charAt(2)+h.charAt(2);}");
    lines.push("return [parseInt(h.slice(0,2),16)||0,parseInt(h.slice(2,4),16)||0,parseInt(h.slice(4,6),16)||0];}");
    lines.push("var br=H2(base);");
    lines.push("function hsl(r,g,b){r/=255;g/=255;b/=255;var mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0,s=0,l=(mx+mn)/2,d=mx-mn;");
    lines.push("if(d){s=l>.5?d/(2-mx-mn):d/(mx+mn);if(mx===r)h=(g-b)/d+(g<b?6:0);else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;}");
    lines.push("return [h,s*100,l*100];}");
    lines.push("var hs=hsl(br[0],br[1],br[2]),hue0=hs[0];");
    lines.push("var sprite=document.createElement('canvas'),s=sprite.getContext('2d');sprite.width=sprite.height=64;");
    lines.push("var core=document.createElement('canvas'),cs2=core.getContext('2d');core.width=core.height=64;");
    lines.push("var lastHue=-999;function build(){var h=cycle?((hue0+((performance.now()/1000)/period)*360)%360):hue0;");
    lines.push("if(Math.abs(h-lastHue)<1.5)return;lastHue=h;");
    lines.push("var g=s.createRadialGradient(32,32,0,32,32,32);");
    lines.push("g.addColorStop(0,'hsla('+h+','+hs[1]+'%,'+hs[2]+'%,1)');");
    lines.push("g.addColorStop(.10,'hsla('+h+','+hs[1]+'%,'+hs[2]+'%,.90)');");
    lines.push("g.addColorStop(.26,'hsla('+h+','+hs[1]+'%,'+hs[2]+'%,.45)');");
    lines.push("g.addColorStop(.50,'hsla('+h+','+hs[1]+'%,'+hs[2]+'%,.12)');");
    lines.push("g.addColorStop(.78,'hsla('+h+','+hs[1]+'%,'+hs[2]+'%,.02)');");
    lines.push("g.addColorStop(1,'hsla('+h+','+hs[1]+'%,'+hs[2]+'%,0)');");
    lines.push("s.clearRect(0,0,64,64);s.fillStyle=g;s.fillRect(0,0,64,64);");
    lines.push("var g2=cs2.createRadialGradient(32,32,0,32,32,32);");
    lines.push("g2.addColorStop(0,'hsla('+h+','+hs[1]+'%,'+hs[2]+'%,1)');");
    lines.push("g2.addColorStop(.32,'hsla('+h+','+hs[1]+'%,'+hs[2]+'%,.92)');");
    lines.push("g2.addColorStop(.55,'hsla('+h+','+hs[1]+'%,'+hs[2]+'%,.46)');");
    lines.push("g2.addColorStop(.80,'hsla('+h+','+hs[1]+'%,'+hs[2]+'%,.08)');");
    lines.push("g2.addColorStop(1,'hsla('+h+','+hs[1]+'%,'+hs[2]+'%,0)');");
    lines.push("cs2.clearRect(0,0,64,64);cs2.fillStyle=g2;cs2.fillRect(0,0,64,64)}");
    lines.push("function draw(){build();var bg=(S.stage==='none')?null:(S.stage||'#050a0e');ctx.clearRect(0,0,W,H);");
    lines.push("if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,W,H)}else{ctx.fillStyle='rgba(0,0,0,0)'}");
    lines.push("var k=W/600,gv=((typeof S.glow==='number')?S.glow:8),glowOn=gv>0,gf=Math.max(.3,Math.min(2.4,gv/8)),l,t,local,jit,cs,ca,hs,ha,cc,q,idx,f,h,c;");
    lines.push("for(i=0;i<D.length;i++){t=lum[i]/255;jit=.94+.12*Math.abs(Math.sin(i*78.233+1.7));local=boost[i]||0;");
    lines.push("cs=(2.2+2.4*Math.pow(t,.85)+1.2*local)*k*jit;ca=(.55+.40*Math.pow(t,.55))*(.9+.1*jit);hs=cs*2.2;ha=(.05+.07*t)*(.85+.15*jit);");
    lines.push("if(glowOn){ctx.globalAlpha=ha*gf;ctx.drawImage(sprite,px[i]-hs/2,py[i]-hs/2,hs,hs)}");
    lines.push("ctx.globalAlpha=ca;ctx.drawImage(core,px[i]-cs/2,py[i]-cs/2,cs,cs)}");
    lines.push("for(q=0;q<C.length;q++){idx=D.length+q;f=.9+.1*Math.sin(q*12.9898);local=boost[idx]||0;c=(1.8+1.6*local)*k*f;h=c*2.6+1.2*k;");
    lines.push("if(glowOn){ctx.globalAlpha=.06+.07*local;ctx.drawImage(sprite,px[idx]-h/2,py[idx]-h/2,h,h)}");
    lines.push("ctx.globalAlpha=.55+.33*local;ctx.drawImage(sprite,px[idx]-c/2,py[idx]-c/2,c,c)}ctx.globalAlpha=1}");
    lines.push("draw();var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduce&&!cycle)return;");
    lines.push("var mouse={x:0,y:0,on:false,down:false},running=false,raf=0,last=0,acc=0,dwell=0;");
    lines.push("function set(e){var r=cv.getBoundingClientRect();if(!r.width||!r.height)return;");
    lines.push("if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){mouse.on=false;mouse.down=false;start();return}");
    lines.push("mouse.x=(e.clientX-r.left)*W/r.width;mouse.y=(e.clientY-r.top)*H/r.height;mouse.on=true;mouse.down=(e.buttons&1)===1;start()}");
    lines.push("function release(){mouse.down=false;start()}");
    lines.push("function step(){if(mouse.on&&mouse.down)dwell=Math.min(1,dwell+.011);else dwell=Math.max(0,dwell-.028);");
    lines.push("var R=140*W/600*(1+dwell*1.35),R2=R*R,force=2.2*(((typeof S.response==='number')?S.response:55)/55)*(1+dwell*.85);");
    lines.push("for(i=0;i<N;i++){vx[i]+=(hx[i]-px[i])*.02;vy[i]+=(hy[i]-py[i])*.02;");
    lines.push("if(mouse.on){var dx=px[i]-mouse.x,dy=py[i]-mouse.y,d2=dx*dx+dy*dy;");
    lines.push("if(d2<R2&&d2>.01){var dd=Math.sqrt(d2),ff=(1-dd/R)*force;vx[i]+=dx/dd*ff;vy[i]+=dy/dd*ff}}");
    lines.push("vx[i]*=.9;vy[i]*=.9;px[i]+=Math.max(-7,Math.min(7,vx[i]));py[i]+=Math.max(-7,Math.min(7,vy[i]))}}");
    lines.push("function settled(){if(cycle||dwell>.002||(mouse.on&&mouse.down))return false;for(i=0;i<N;i++)if(Math.abs(vx[i])>.04||Math.abs(vy[i])>.04||(!mouse.on&&(Math.abs(px[i]-hx[i])>.2||Math.abs(py[i]-hy[i])>.2)))return false;return true}");
    lines.push("function frame(now){if(!running)return;var dt=Math.min(50,now-last);last=now;acc+=dt;var n=0;");
    lines.push("while(acc>=16.667&&n++<3){step();acc-=16.667}draw();if(settled()){running=false;return}raf=requestAnimationFrame(frame)}");
    lines.push("function start(){if(running||document.hidden)return;running=true;last=performance.now()-20;acc=16.667;raf=requestAnimationFrame(frame)}");
    lines.push("addEventListener('pointermove',set);addEventListener('pointerdown',function(e){set(e)});addEventListener('pointerup',release);addEventListener('blur',release);");
    lines.push("new MutationObserver(function(){lastHue=-999;draw()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});");
    lines.push("if(cycle)start();})();");
    return lines.join("\n");
  }

  function exportField() {
    if (!hasImage || busy) return;
    download("hoshikuzu-field.js", new Blob([rendererSource()], { type: "text/javascript" }));
    setStatus("status.exported", "field.js");
  }

  function exportJson() {
    if (!hasImage || busy) return;
    var json = { width: W, height: H, detail: detail, contour: contour, settings: settingsObject() };
    download("hoshikuzu.json", new Blob([JSON.stringify(json)], { type: "application/json" }));
    setStatus("status.exported", "json");
  }

  function exportHtml() {
    if (!hasImage || busy) return;
    var body = rendererSource().replace(/<\/script/gi, "<\\/script");
    var pageBg = stageColor() || "transparent";
    var html = "<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Hoshikuzu Field</title><style>html,body{margin:0;min-height:100%;background:" + pageBg + "}body{display:grid;place-items:center}canvas{display:block;width:min(92vw,600px);height:auto;color:#e8f2f8}</style><canvas id=\"aboutField\"></canvas><script>" + body + "<\/script></html>";
    download("hoshikuzu.html", new Blob([html], { type: "text/html" }));
    setStatus("status.exported", "html");
  }

  function exportPng() {
    if (!hasImage || busy) return;
    var out = document.createElement("canvas");
    out.width = W * 2;
    out.height = H * 2;
    var octx = out.getContext("2d");
    octx.drawImage(canvas, 0, 0, out.width, out.height);
    out.toBlob(function (blob) {
      if (blob) download("hoshikuzu@2x.png", blob);
    }, "image/png");
    setStatus("status.exported", "png@2x");
  }

  function schedule() {
    if (!hasImage) return;
    if (busy) { pending = true; return; }
    if (schedule.timer) clearTimeout(schedule.timer);
    schedule.timer = setTimeout(function () {
      schedule.timer = null;
      regenerate();
    }, 160);
  }

  function bind(el, key, out, structural) {
    el.addEventListener("input", function () {
      state[key] = +el.value;
      out.textContent = key === "contour" ? el.value + "%" : el.value;
      if (key === "glow") { draw(); return; }
      if (key === "hueSpeed") { buildSprite(); draw(); start(); return; }
      if (key === "response") return;
      if (structural) schedule();
    });
  }

  /* ---------- 滑条初始化 ---------- */
  tuneRange(density);
  tuneRange(edgeInput);
  tuneRange(contourInput);
  tuneRange(glowInput);
  tuneRange(responseInput);
  tuneRange(hueSpeedInput);

  bind(density, "density", vDensity, true);
  bind(edgeInput, "edge", vEdge, true);
  bind(contourInput, "contour", vContour, true);
  bind(glowInput, "glow", vGlow, false);
  bind(responseInput, "response", vResponse, false);
  bind(hueSpeedInput, "hueSpeed", { textContent: "" }, false);

  /* ---------- 颜色面板 ---------- */
  var PRESETS = ["#dcebf3", "#7ba9c1", "#14232c", "#d8a24a", "#6fc7b5", "#9b8ad4"];
  PRESETS.forEach(function (hex) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "swatch";
    b.setAttribute("data-color", hex);
    b.setAttribute("aria-label", hex);
    b.setAttribute("aria-checked", hex === state.color ? "true" : "false");
    b.style.background = hex;
    b.addEventListener("click", function () { setColor(hex); });
    swatches.appendChild(b);
  });

  colorPick.addEventListener("input", function () { setColor(colorPick.value); });
  [cR, cG, cB].forEach(function (inp) {
    inp.addEventListener("input", function () {
      var v = Math.max(0, Math.min(255, Math.round(+inp.value || 0)));
      if (String(v) !== inp.value && document.activeElement !== inp) inp.value = v;
      syncColorFromNumbers();
    });
    inp.addEventListener("change", function () {
      inp.value = Math.max(0, Math.min(255, Math.round(+inp.value || 0)));
      syncColorFromNumbers();
    });
  });

  cycleToggle.addEventListener("change", function () {
    state.cycle = cycleToggle.checked;
    updateButtons();
    buildSprite();
    draw();
    if (state.cycle) start();
  });

  /* ---------- 画布底色 ---------- */
  var stageSwatches = document.getElementById("stageSwatches");
  var stagePick = document.getElementById("stagePick");
  var STAGE_PRESETS = [
    { v: "auto", label: "stage.auto", cls: "swatch--auto" },
    { v: "#f5fafd", label: "", cls: "" },
    { v: "#0a141a", label: "", cls: "" },
    { v: "#14232c", label: "", cls: "" },
    { v: "none", label: "stage.none", cls: "swatch--auto swatch--none" }
  ];
  var stageBtns = [];

  function paintStage() {
    if (!stageBtns || !stageBtns.length) return;
    for (var i = 0; i < stageBtns.length; i++) {
      stageBtns[i].setAttribute("aria-checked", stageBtns[i].getAttribute("data-v") === state.stage ? "true" : "false");
    }
    var hex = state.stage === "auto" ? stageColor() : (state.stage === "none" ? "#ffffff" : state.stage);
    if (hex && stagePick.value.toLowerCase() !== hex.toLowerCase()) stagePick.value = hex;
  }
  function setStage(v) {
    state.stage = v;
    paintStage();
    balanceInk();
    draw();
  }
  /* 底色与粒子色对比不足时自动换边，避免浅底浅点 / 深底深点看不见 */
  function relLum(hex) {
    var c = hexToRgb(normHex(hex));
    return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
  }
  function balanceInk() {
    var bg = stageColor();
    if (!bg) return;
    var bl = relLum(bg), cl = relLum(state.color);
    if (bl > 0.55 && cl > 0.6) setColor("#14232c");
    else if (bl < 0.3 && cl < 0.35) setColor("#dcebf3");
  }
  STAGE_PRESETS.forEach(function (item) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "swatch " + item.cls;
    b.setAttribute("data-v", item.v);
    if (item.label) {
      b.setAttribute("data-i18n", item.label);
      b.textContent = T(item.label);
    } else {
      b.setAttribute("aria-label", item.v);
      b.style.background = item.v;
    }
    b.addEventListener("click", function () { setStage(item.v); });
    stageSwatches.appendChild(b);
    stageBtns.push(b);
  });
  stagePick.addEventListener("input", function () { setStage(normHex(stagePick.value)); });
  paintStage();

  /* ---------- 主题 / 语言按钮 ---------- */
  themeBtn.addEventListener("click", cycleTheme);
  langBtn.addEventListener("click", function () { setLang(lang === "en" ? "zh" : "en"); });
  if (mq) {
    var onThemeChange = function () { if (themeMode === "auto") paintTheme("auto"); };
    if (mq.addEventListener) mq.addEventListener("change", onThemeChange);
    else if (mq.addListener) mq.addListener(onThemeChange);
  }

  /* ---------- 文件与拖放 ---------- */
  pick.addEventListener("click", function () { fileInput.click(); });
  fileInput.addEventListener("change", function () {
    if (fileInput.files && fileInput.files[0]) loadFile(fileInput.files[0]);
  });

  ["dragenter", "dragover"].forEach(function (type) {
    drop.addEventListener(type, function (e) {
      e.preventDefault();
      drop.classList.add("is-drop");
    });
  });
  ["dragleave", "drop"].forEach(function (type) {
    drop.addEventListener(type, function (e) {
      e.preventDefault();
      drop.classList.remove("is-drop");
    });
  });
  drop.addEventListener("drop", function (e) {
    var file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) loadFile(file);
  });
  empty.addEventListener("click", function () { fileInput.click(); });

  refToggle.addEventListener("change", function () {
    refImg.classList.toggle("is-on", refToggle.checked && hasImage);
  });

  generateBtn.addEventListener("click", regenerate);
  exportDataBtn.addEventListener("click", exportData);
  exportFieldBtn.addEventListener("click", exportField);
  exportJsonBtn.addEventListener("click", exportJson);
  exportHtmlBtn.addEventListener("click", exportHtml);
  exportPngBtn.addEventListener("click", exportPng);

  /* ---------- 画布交互 ---------- */
  canvas.addEventListener("pointerdown", function (e) {
    pointer.touch = e.pointerType === "touch";
    dwell = 0;
    track(e);
    pointer.down = true;
    start();
  });
  canvas.addEventListener("pointermove", track);
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", function () { pointer.on = false; release(); });
  canvas.addEventListener("pointerleave", function (e) {
    if (e.pointerType === "mouse") { pointer.on = false; pointer.down = false; start(); }
  });
  window.addEventListener("pointerup", release);

  /* ---------- 小窗拖拽 / 缩放 ---------- */
  var MINI_KEY = "hkz-mini-v1";
  var miniBox = { w: 240, h: 200 };
  try {
    var savedMini = JSON.parse(localStorage.getItem(MINI_KEY) || "null");
    if (savedMini && +savedMini.w > 100 && +savedMini.h > 80) {
      miniBox.w = +savedMini.w;
      miniBox.h = +savedMini.h;
    }
  } catch (e) {}
  function applyMiniBox() {
    miniBox.w = Math.max(140, Math.min(420, miniBox.w));
    miniBox.h = Math.max(110, Math.min(420, miniBox.h));
    root.style.setProperty("--mini-w", miniBox.w + "px");
    root.style.setProperty("--mini-h", miniBox.h + "px");
    if (miniShown) updateMini();
  }
  function saveMiniBox() {
    try { localStorage.setItem(MINI_KEY, JSON.stringify(miniBox)); } catch (e) {}
  }
  applyMiniBox();

  var miniDrag = null, miniMoved = false;
  function miniStart(e, mode) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    miniMoved = false;
    miniDrag = {
      mode: mode,
      pid: e.pointerId,
      x: e.clientX, y: e.clientY,
      right: parseInt(mini.style.right || "0", 10) || 0,
      bottom: parseInt(mini.style.bottom || "0", 10) || 0,
      w: miniBox.w, h: miniBox.h,
      left: mini.getBoundingClientRect().left,
      top: mini.getBoundingClientRect().top
    };
    if (mode === "move" && !mini.style.right) {
      mini.style.right = (window.innerWidth - mini.getBoundingClientRect().right) + "px";
      mini.style.bottom = (window.innerHeight - mini.getBoundingClientRect().bottom) + "px";
      miniDrag.right = parseInt(mini.style.right, 10) || 0;
      miniDrag.bottom = parseInt(mini.style.bottom, 10) || 0;
    }
    try { (mode === "move" ? mini : miniResize).setPointerCapture(e.pointerId); } catch (err) {}
    mini.classList.add("is-drag");
  }
  function miniMove(e) {
    if (!miniDrag || e.pointerId !== miniDrag.pid) return;
    var dx = e.clientX - miniDrag.x, dy = e.clientY - miniDrag.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) miniMoved = true;
    if (miniMoved) e.preventDefault();
    if (miniDrag.mode === "move") {
      var nr = miniDrag.right - dx, nb = miniDrag.bottom - dy;
      nr = Math.max(4, Math.min(window.innerWidth - 60, nr));
      nb = Math.max(4, Math.min(window.innerHeight - 40, nb));
      mini.style.right = nr + "px";
      mini.style.bottom = nb + "px";
    } else {
      miniBox.w = miniDrag.w - dx;
      miniBox.h = miniDrag.h - dy;
      applyMiniBox();
    }
  }
  function miniEnd(e) {
    if (!miniDrag || (e && e.pointerId !== miniDrag.pid)) return;
    if (miniMoved && miniDrag.mode === "resize") saveMiniBox();
    miniDrag = null;
    mini.classList.remove("is-drag");
  }
  /* 整个小窗按住就能拖；只有右下 18px 归缩放手柄 */
  mini.addEventListener("pointerdown", function (e) {
    if (e.target && e.target.closest && e.target.closest("#miniResize")) return;
    miniStart(e, "move");
  });
  miniResize.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.stopPropagation();
    miniStart(e, "resize");
  });
  mini.addEventListener("pointermove", miniMove);
  miniResize.addEventListener("pointermove", miniMove);
  mini.addEventListener("pointerup", miniEnd);
  miniResize.addEventListener("pointerup", miniEnd);
  mini.addEventListener("pointercancel", miniEnd);
  miniResize.addEventListener("pointercancel", miniEnd);

  mini.addEventListener("click", function () {
    if (miniMoved) { miniMoved = false; return; }
    previewSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- 分隔条：PC 下拖动改预览宽度 ---------- */
  var RAIL_KEY = "hkz-rail-v1";
  function applyRail(w) {
    w = Math.max(340, Math.min(760, w));
    root.style.setProperty("--rail", w + "px");
    fitCanvas();
  }
  try {
    var savedRail = +localStorage.getItem(RAIL_KEY);
    if (savedRail >= 340 && savedRail <= 760) applyRail(savedRail);
  } catch (e) {}
  var splitDrag = null;
  split.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    split.classList.add("is-hot");
    splitDrag = {
      pid: e.pointerId,
      x: e.clientX,
      rail: parseInt(getComputedStyle(root).getPropertyValue("--rail"), 10) || 520
    };
    try { split.setPointerCapture(e.pointerId); } catch (err) {}
    e.preventDefault();
  });
  split.addEventListener("pointermove", function (e) {
    if (!splitDrag || e.pointerId !== splitDrag.pid) return;
    applyRail(splitDrag.rail - (e.clientX - splitDrag.x));
  });
  function splitEnd(e) {
    if (!splitDrag || (e && e.pointerId !== splitDrag.pid)) return;
    split.classList.remove("is-hot");
    splitDrag = null;
    var w = parseInt(getComputedStyle(root).getPropertyValue("--rail"), 10);
    if (w) { try { localStorage.setItem(RAIL_KEY, w); } catch (err) {} }
    fitCanvas();
  }
  split.addEventListener("pointerup", splitEnd);
  split.addEventListener("pointercancel", splitEnd);

  /* ---------- 滚动 / 尺寸 ---------- */
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      onScroll();
      ticking = false;
    });
  }, { passive: true });

  window.addEventListener("resize", function () {
    fitCanvas();
    if (miniShown) updateMini();
    onScroll();
  });

  window.addEventListener("beforeunload", function () {
    if (refUrl) URL.revokeObjectURL(refUrl);
  });

  /* ---------- 启动 ---------- */
  paintTheme(themeMode);
  setLang(lang, false);
  setColor(state.color);
  updateButtons();
  setStatus("status.waiting");
  stageInfo.textContent = T("preview.none");
})();

