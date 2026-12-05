/*
  Hoshikuzu / 星屑 · Particle Portrait Studio
  Copyright (C) 2026 GroundRLed

  This file is part of Hoshikuzu, licensed under the GNU General Public
  License, version 2. See LICENSE at the repository root.
  SPDX-License-Identifier: GPL-2.0-only
*/
/* 首帧继承主站：主题（ps-theme-mode）与语言（ps-lang）。 */
(function () {
  var r = document.documentElement;
  function gp(n) {
    var m = location.search.match(new RegExp("[?&]" + n + "=([^&]*)"));
    return m ? decodeURIComponent(m[1]) : null;
  }
  var m = "auto";
  try { m = localStorage.getItem("ps-theme-mode") || "auto"; } catch (e) {}
  var pt = gp("theme");
  if (pt === "light" || pt === "dark" || pt === "auto") m = pt;
  var d = m === "auto" ? (window.matchMedia ? matchMedia("(prefers-color-scheme: dark)").matches : false) : (m === "dark");
  r.setAttribute("data-theme", d ? "dark" : "light");
  r.setAttribute("data-theme-mode", m);
  var L = "zh";
  try { L = localStorage.getItem("ps-lang") === "en" ? "en" : "zh"; } catch (e) {}
  r.setAttribute("data-lang", L);
  r.setAttribute("lang", L === "en" ? "en" : "zh-CN");
})();

