/*
  Hoshikuzu / 星屑 · Particle Portrait Studio
  Copyright (C) 2026 GroundRLed

  This file is part of Hoshikuzu, licensed under the GNU General Public
  License, version 2. See LICENSE at the repository root.
  SPDX-License-Identifier: GPL-2.0-only
*/
/* 独立发布（双击 / GitHub Pages）时，自动隐藏站内返回链接。 */
if (location.pathname.replace(/\\/g, "/").indexOf("assets/projects/Hoshikuzu") < 0) {
  var bk = document.getElementById("backSite");
  if (bk) bk.style.display = "none";
}

