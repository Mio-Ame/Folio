export const context = () => window.SillyTavern.getContext();
const find = (s) => document.querySelector(s);
const selectors = {
  import: "#character_import_button",
  create: "#rm_button_create",
  group: "#rm_button_group_chats",
  characters: "#rightNavDrawerIcon",
  api: "#API-status-top",
  world: "#WIDrawerIcon",
  preset: "#leftNavDrawerIcon",
  extensions: "#extensions-settings-button .drawer-icon",
  persona: "#persona-management-button .drawer-icon",
};

export function clickFavorite(wanted) {
  const c = context(),
    avatar = c.characters[c.characterId]?.avatar;
  const star = find("#favorite_button");
  if (
    !star ||
    c.menuType === "create" ||
    !avatar ||
    find("#avatar_url_pole")?.value !== avatar
  )
    return false;
  if (star.classList.contains("fav_on") !== wanted) star.click();
  return star.classList.contains("fav_on") === wanted;
}
// Older ST forks may omit these optional repaint helpers.
export async function refreshFavorites() {
  await Promise.allSettled([
    import("/script.js").then((m) => m.printCharacters?.(false)),
    import("/scripts/RossAscends-mods.js").then((m) => m.favsToHotswap?.()),
  ]);
}
export async function rememberCharacter(index) {
  try {
    const m = await import("/script.js");
    m.setActiveCharacter?.(String(index));
    m.setActiveGroup?.(null);
    context().saveSettingsDebounced?.();
  } catch {
    /* Current chat remains selected even if persistence is unavailable. */
  }
}

export function nativeTarget(key) {
  const el = find(selectors[key] ?? "#fl-missing");
  if (!el) throw Error("当前酒馆未提供此入口，请从原生菜单打开");
  return () => {
    if (
      ["create", "group"].includes(key) &&
      !find("#rightNavDrawerIcon")?.classList.contains("openIcon")
    )
      find("#rightNavDrawerIcon")?.click();
    if (!el.classList.contains("openIcon")) el.click();
  };
}

const names = {
  leftNavDrawerIcon: "预设",
  WIDrawerIcon: "世界书",
  "API-status-top": "API 连接",
  rightNavDrawerIcon: "角色管理",
  "extensions-settings-button": "扩展管理",
  "persona-management-button": "人设管理",
};

function isRawDomId(label) {
  return /^[a-z0-9]+(?:[_-][a-z0-9]+)+$/i.test(label) && !/[\u4e00-\u9fff]/.test(label);
}

function isElementVisible(el, checkRect) {
  if (!el || el.hidden || el.getAttribute?.("aria-hidden") === "true") return false;
  if (el.matches?.("[disabled], [hidden]")) return false;
  let cs;
  try {
    cs = getComputedStyle(el);
  } catch {
    return true;
  }
  if (cs && (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0")) {
    return false;
  }
  if (checkRect && typeof el.getBoundingClientRect === "function") {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
  }
  return true;
}

function cleanLabel(el, key) {
  if (names[key]) return names[key];
  const candidates = [
    el.getAttribute?.("data-folio-label"),
    el.title,
    el.getAttribute?.("aria-label"),
    el.textContent?.trim(),
  ];
  for (const raw of candidates) {
    if (!raw) continue;
    const text = String(raw).replace(/\s+/g, " ").trim();
    // Reject concatenated multi-line dumps or raw English DOM IDs.
    if (!text || text.length > 24 || isRawDomId(text)) continue;
    return text;
  }
  return "";
}

export function dockTargets(dockMeta = {}) {
  const buttons = document.querySelectorAll(
    '#top-settings-holder .drawer-icon,#top-bar button,#extensionsMenu > div, [data-folio-launcher],body > :is(button,[role="button"],.floating-button,.floatingButton)',
  );
  const checkRect = (document.body?.offsetWidth || 0) > 0;
  const entries = new Map();
  for (const el of buttons) {
    const id = el.id || "";
    const cls = typeof el.className === "string" ? el.className : "";
    if (id.startsWith("fl-") || el.closest?.("#fl-host")) continue;
    if (/(?:^|_)wand_container$/i.test(id) || /(?:^|\s)[^ ]*_wand_container(?:\s|$)/i.test(cls))
      continue;
    if (!isElementVisible(el, checkRect)) continue;
    // Skip wrapper containers that only wrap other clickable buttons.
    if (
      el.tagName !== "BUTTON" &&
      el.querySelector?.('button, [role="button"], .interactable')
    )
      continue;
    if (el.parentElement === document.body) {
      let pos = "";
      try {
        pos = getComputedStyle(el).position;
      } catch {
        pos = "";
      }
      if (pos !== "fixed") continue;
    }
    const key =
      id ||
      el.closest?.(".drawer")?.id ||
      el.title ||
      el.getAttribute?.("aria-label") ||
      el.textContent?.trim();
    if (!key || entries.has(key) || key.length > 120) continue;
    const meta = dockMeta?.[key];
    if (meta?.hidden) continue;
    const label = meta?.alias?.trim() || cleanLabel(el, key);
    if (!label) continue;
    entries.set(key, {
      key,
      label: label.slice(0, 24),
      run: () => {
        if (el.isConnected && !el.classList.contains("openIcon")) el.click();
      },
    });
  }
  return [...entries.values()];
}

export function conflicts() {
  const found = new Set();
  for (const el of document.querySelectorAll('script[src*="/extensions/"]')) {
    const slug = el.src.match(/\/extensions\/(?:third-party\/)?([^/]+)/i)?.[1];
    if (slug && /(?:^|-)(?:st-mate|redbird-tools|pie-fontmanager)$/i.test(slug))
      found.add(slug);
  }
  if (find("#st-mate, #stm-root")) found.add("st-mate");
  if (find("#redbird-tools, #redbird-root")) found.add("RedBird-Tools");
  return [...found];
}

export function coexistenceTargets() {
  const items = [];
  const seen = new Set();
  const add = (id, moduleId, label, kind) => {
    if (seen.has(id)) return;
    seen.add(id);
    items.push({ id, moduleId, label, kind });
  };
  for (const el of document.querySelectorAll('script[src*="/extensions/"]')) {
    const slug = el.src.match(/\/extensions\/(?:third-party\/)?([^/]+)/i)?.[1];
    if (!slug) continue;
    if (/worldbook[-_]?organizer/i.test(slug)) {
      add(slug, "wo-advanced", "独立世界书管理扩展", "worldbook");
    } else if (/pie[-_]?fontmanager/i.test(slug)) {
      add(slug, "typography", "独立字体排版扩展", "typography");
    } else if (/(?:^|-)st-mate$/i.test(slug)) {
      add(slug, "shell", "同类外壳布局扩展", "shell");
    } else if (/(?:^|-)redbird-tools$/i.test(slug)) {
      add(slug, "shell", "同类工具箱扩展", "shell");
    }
  }
  if (find("#wbo-panel, .wbo-dd-pill")) {
    add("worldbook-organizer", "wo-advanced", "独立世界书管理扩展", "worldbook");
  }
  return items;
}
