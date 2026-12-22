// .folio-theme package import/export (with author signature card & managed regex),
// compact config share code, and virtualized slice helper for 2,000+ themes.
import { SLOT_DEFS } from "./slot-registry.js";

function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(code) {
  const padded = String(code || "")
    .trim()
    .replace(/-/g, "+")
    .replace(/_/g, "/")
    .padEnd(Math.ceil(String(code || "").trim().length / 4) * 4, "=");
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function exportThemePackage({ settings, name, author, handle, license, notes, managedRegex = [] }) {
  const slots = {};
  for (const def of SLOT_DEFS) {
    if (settings.slots?.[def.id]) slots[def.id] = structuredClone(settings.slots[def.id]);
  }
  return {
    format: "folio-theme",
    version: 2,
    id: `theme_${Date.now().toString(36)}`,
    name: String(name || "我的主题").slice(0, 60),
    baseThemeId: settings.themeId === "ink" ? "ink" : "paper",
    material: settings.material || "liquid",
    accent: settings.accent || "",
    authorCard: {
      author: String(author || "匿名作者").slice(0, 40),
      handle: String(handle || "").slice(0, 60),
      license: String(license || "个人使用").slice(0, 40),
      notes: String(notes || "").slice(0, 200),
    },
    slots,
    managedRegex: Array.isArray(managedRegex) ? managedRegex.slice(0, 20) : [],
    exportedAt: Date.now(),
  };
}

export function parseThemePackage(raw) {
  const data = typeof raw === "string" ? JSON.parse(raw) : raw;
  if (!data || typeof data !== "object") throw new Error("无效的主题包数据");
  if (data.format && data.format !== "folio-theme") {
    throw new Error("不是有效的 .folio-theme 主题包");
  }
  const safeSlots = {};
  if (data.slots && typeof data.slots === "object") {
    for (const def of SLOT_DEFS) {
      const entry = data.slots[def.id];
      if (entry && typeof entry === "object") safeSlots[def.id] = entry;
    }
  }
  return {
    id: String(data.id || `theme_${Date.now().toString(36)}`).slice(0, 80),
    name: String(data.name || "导入主题").slice(0, 60),
    baseThemeId: data.baseThemeId === "ink" ? "ink" : "paper",
    material: ["liquid", "frosted", "paper", "custom"].includes(data.material)
      ? data.material
      : "liquid",
    accent: /^#[0-9a-f]{6}$/i.test(data.accent || "") ? data.accent : "",
    authorCard: {
      author: String(data.authorCard?.author || "未知作者").slice(0, 40),
      handle: String(data.authorCard?.handle || "").slice(0, 60),
      license: String(data.authorCard?.license || "").slice(0, 40),
      notes: String(data.authorCard?.notes || "").slice(0, 200),
    },
    slots: safeSlots,
    managedRegex: Array.isArray(data.managedRegex) ? data.managedRegex.slice(0, 20) : [],
    updatedAt: Date.now(),
  };
}

export function encodeShareCode(settings) {
  const compact = {
    v: 2,
    t: settings.themeId === "ink" ? "i" : "p",
    m: settings.material || "liquid",
    a: settings.accent || "",
    s: settings.slots || {},
  };
  return "FL2:" + toBase64Url(JSON.stringify(compact));
}

export function decodeShareCode(code) {
  const trimmed = String(code || "").trim();
  if (!trimmed.startsWith("FL2:")) throw new Error("分享码格式不正确（需以 FL2: 开头）");
  const data = JSON.parse(fromBase64Url(trimmed.slice(4)));
  return {
    themeId: data.t === "i" ? "ink" : "paper",
    material: ["liquid", "frosted", "paper", "custom"].includes(data.m) ? data.m : "liquid",
    accent: /^#[0-9a-f]{6}$/i.test(data.a || "") ? data.a : "",
    slots: data.s && typeof data.s === "object" ? data.s : {},
  };
}

// Virtual window helper for browsing 2,000+ themeIndex records smoothly.
export function sliceVirtualThemeList(items, scrollTop, viewportHeight, rowHeight = 64, overscan = 6) {
  const total = items.length;
  const start = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
  const visibleCount = Math.ceil(viewportHeight / rowHeight) + overscan * 2;
  const end = Math.min(total, start + visibleCount);
  return {
    start,
    end,
    totalHeight: total * rowHeight,
    offsetTop: start * rowHeight,
    slice: items.slice(start, end),
  };
}
