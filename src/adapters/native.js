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

const KNOWN_NAMES = {
  leftNavDrawerIcon: "预设",
  WIDrawerIcon: "世界书",
  "API-status-top": "API 连接",
  rightNavDrawerIcon: "角色管理",
  "extensions-settings-button": "扩展管理",
  "persona-management-button": "人设管理",
};

const EXCLUDED_BODY_IDS = new Set([
  "fl-host",
  "fl-diag-ball",
  "fl-diag-refresh",
  "fl-return",
  "sheld",
  "top-bar",
  "top-settings-holder",
  "shadow_popup",
  "toast-container",
  "bg1",
  "extensionsMenu",
  "options",
]);

function isRawDomId(label) {
  return /^[a-z0-9]+(?:[_-][a-z0-9]+)+$/i.test(label) && !/[\u4e00-\u9fff]/.test(label);
}

function cleanLabel(el, key) {
  if (KNOWN_NAMES[key]) return KNOWN_NAMES[key];
  const candidates = [
    el.getAttribute?.("data-folio-label"),
    el.title,
    el.getAttribute?.("aria-label"),
    el.querySelector?.("span, .extension_name, .menu_name")?.textContent,
    el.textContent,
  ];
  for (const raw of candidates) {
    if (!raw) continue;
    const text = String(raw).replace(/\s+/g, " ").trim();
    if (!text || text.length > 28 || isRawDomId(text)) continue;
    return text;
  }
  return "";
}

function clickableLeaf(el) {
  if (!el) return null;
  if (el.matches?.("button, a, [role='button'], .list-group-item, .interactable")) return el;
  return el.querySelector?.("button, a, [role='button'], .interactable") || el;
}

function isFolioNode(el) {
  const id = el.id || "";
  const cls = typeof el.className === "string" ? el.className : "";
  return (
    id.startsWith("fl-") ||
    /(?:^|\s)fl-/.test(cls) ||
    Boolean(el.closest?.("#fl-host"))
  );
}

function isExplicitlyHiddenItem(el) {
  if (!el || el.hidden || el.getAttribute?.("aria-hidden") === "true") return true;
  if (el.matches?.("[disabled], [hidden]")) return true;
  const inlineDisplay = el.style?.display;
  if (inlineDisplay === "none") return true;
  return false;
}

export function applyDockHiddenOriginals(dockMeta = {}) {
  if (typeof document === "undefined" || !document.body) return;
  for (const el of document.body.children || []) {
    if (isFolioNode(el) || EXCLUDED_BODY_IDS.has(el.id)) continue;
    const key = el.id || el.title || el.getAttribute?.("aria-label") || "";
    if (!key) continue;
    const hideOrig = Boolean(dockMeta?.[key]?.hideOriginal);
    el.classList?.toggle?.("fl-dock-hidden-orig", hideOrig);
  }
}

export function dockTargets(dockMeta = {}) {
  const entries = new Map();
  const checkRect = (document.body?.offsetWidth || 0) > 0;

  // Channel A: SillyTavern #extensionsMenu > * (collect even when #extensionsMenu itself is collapsed/hidden!)
  const menuItems = document.querySelectorAll("#extensionsMenu > *");
  for (const el of menuItems) {
    if (isFolioNode(el) || isExplicitlyHiddenItem(el)) continue;
    const id = el.id || "";
    const cls = typeof el.className === "string" ? el.className : "";
    if (/(?:^|_)wand_container$/i.test(id) && !el.querySelector?.("button, .interactable, a, span"))
      continue;
    if (/(?:^|\s)[^ ]*_wand_container(?:\s|$)/i.test(cls) && !el.textContent?.trim()) continue;
    const target = clickableLeaf(el);
    if (!target || isFolioNode(target)) continue;
    const key = id || target.id || el.title || el.getAttribute?.("aria-label") || el.textContent?.trim();
    if (!key || entries.has(key) || key.length > 120) continue;
    const meta = dockMeta?.[key];
    if (meta?.hidden) continue;
    const label = meta?.alias?.trim() || cleanLabel(el, key);
    if (!label) continue;
    entries.set(key, {
      key,
      label: label.slice(0, 24),
      kind: "menu",
      canHideOriginal: false,
      run: () => {
        if (target.isConnected) target.click();
      },
    });
  }

  // Channel B: Visible 3rd-party fixed floating buttons mounted on document.body
  for (const el of document.body?.children || []) {
    if (isFolioNode(el) || EXCLUDED_BODY_IDS.has(el.id)) continue;
    if (el.matches?.(".drawer-content, .popup, dialog, script, style, link")) continue;
    let cs;
    try {
      cs = getComputedStyle(el);
    } catch {
      continue;
    }
    if (!cs || cs.position !== "fixed" || cs.display === "none" || cs.visibility === "hidden")
      continue;
    // Do not filter out if WE hid it via fl-dock-hidden-orig so user can still restore it.
    const isHiddenByUs = el.classList?.contains?.("fl-dock-hidden-orig");
    if (checkRect && !isHiddenByUs && typeof el.getBoundingClientRect === "function") {
      const r = el.getBoundingClientRect();
      if (r.width < 20 || r.height < 20 || r.width > 120 || r.height > 120) continue;
    }
    const key = el.id || el.title || el.getAttribute?.("aria-label") || el.textContent?.trim();
    if (!key || entries.has(key) || key.length > 120) continue;
    const meta = dockMeta?.[key];
    if (meta?.hidden) continue;
    const label = meta?.alias?.trim() || cleanLabel(el, key) || "悬浮插件";
    entries.set(key, {
      key,
      label: label.slice(0, 24),
      kind: "floating",
      canHideOriginal: true,
      originalHidden: Boolean(meta?.hideOriginal || isHiddenByUs),
      run: () => {
        const target = clickableLeaf(el);
        if (target?.isConnected) target.click();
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
