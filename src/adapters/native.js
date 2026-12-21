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
export function dockTargets() {
  const buttons = document.querySelectorAll(
    '#top-settings-holder .drawer-icon,#top-bar button,#extensionsMenu > div, [data-folio-launcher],body > :is(button,[role="button"],.floating-button,.floatingButton)',
  );
  const entries = new Map();
  for (const el of buttons) {
    if (
      el.id.startsWith("fl-") ||
      el.closest("#fl-host") ||
      el.matches("[disabled]")
    )
      continue;
    if (
      el.parentElement === document.body &&
      getComputedStyle(el).position !== "fixed"
    )
      continue;
    const key =
      el.id ||
      el.closest(".drawer")?.id ||
      el.title ||
      el.getAttribute("aria-label") ||
      el.textContent?.trim();
    if (!key || entries.has(key) || key.length > 120) continue;
    const label =
      names[key] ||
      el.title ||
      el.getAttribute("aria-label") ||
      el.textContent?.trim() ||
      key;
    entries.set(key, {
      key,
      label: label.slice(0, 40),
      run: () => {
        if (el.isConnected && !el.classList.contains("openIcon")) el.click();
      },
    });
  }
  return [...entries.values()];
}
export function conflicts() {
  const names = new Set();
  for (const el of document.querySelectorAll('script[src*="/extensions/"]')) {
    const slug = el.src.match(/\/extensions\/(?:third-party\/)?([^/]+)/i)?.[1];
    if (slug && /(?:^|-)(?:st-mate|redbird-tools|pie-fontmanager)$/i.test(slug))
      names.add(slug);
  }
  if (find("#st-mate, #stm-root")) names.add("st-mate");
  if (find("#redbird-tools, #redbird-root")) names.add("RedBird-Tools");
  return [...names];
}
