// 12+1 pluggable theme slot registry and 4-tier material presets.
export const MATERIALS = [
  { id: "liquid", name: "液态玻璃", blur: 24, opacity: 0.72, specular: true },
  { id: "frosted", name: "轻磨砂", blur: 9, opacity: 0.84, specular: false },
  { id: "paper", name: "极简纸面", blur: 0, opacity: 1, specular: false },
  { id: "custom", name: "自定义", blur: 16, opacity: 0.82, specular: true },
];

export const BASE_THEMES = {
  paper: {
    id: "paper",
    name: "Paper Glass",
    dark: false,
    material: "liquid",
    surfaceHex: "#eef4fb",
    slots: {
      palette: { accent: "#2f74b5", bgPage: "#eef4fb", bgCard: "rgba(255,255,255,0.72)", textPrimary: "#203550", textSecondary: "#546985", quote: "#286998" },
      readingTheme: { paperBg: "rgba(255,255,255,0.78)", ink: "#203550", widthMode: "centered", texture: "none" },
      typography: { fontFamily: "", size: 15, lineHeight: 1.72, letterSpacing: 0, paragraphGap: 12, statusFontEnabled: false, statusFontFamily: "" },
      tabbarPack: { style: "glass-pill", showLabels: true },
      actionIcons: { pack: "phosphor", customMap: {} },
      splashPack: { enabled: false, assetHash: "" },
      shelfBanner: { visible: true, assetHash: "" },
      cardWatermark: { opacity: 0, assetHash: "" },
      avatarFrame: { style: "clean" },
      floorDivider: { style: "subtle" },
      effects: { blur: 24, opacity: 0.72, reducedMotion: false },
      layoutPreset: { navMode: "auto", shelfStand: 1 },
    },
  },
  ink: {
    id: "ink",
    name: "Night Ink",
    dark: true,
    material: "liquid",
    surfaceHex: "#131820",
    slots: {
      palette: { accent: "#6aa8e8", bgPage: "#131820", bgCard: "rgba(32,44,60,0.76)", textPrimary: "#e2ebf8", textSecondary: "#adc0da", quote: "#93c8f4" },
      readingTheme: { paperBg: "rgba(28,38,52,0.82)", ink: "#e2ebf8", widthMode: "centered", texture: "none" },
      typography: { fontFamily: "", size: 15, lineHeight: 1.72, letterSpacing: 0, paragraphGap: 12, statusFontEnabled: false, statusFontFamily: "" },
      tabbarPack: { style: "glass-pill", showLabels: true },
      actionIcons: { pack: "phosphor", customMap: {} },
      splashPack: { enabled: false, assetHash: "" },
      shelfBanner: { visible: true, assetHash: "" },
      cardWatermark: { opacity: 0, assetHash: "" },
      avatarFrame: { style: "clean" },
      floorDivider: { style: "subtle" },
      effects: { blur: 24, opacity: 0.76, reducedMotion: false },
      layoutPreset: { navMode: "auto", shelfStand: 1 },
    },
  },
};

export const SLOT_DEFS = [
  { id: "palette", label: "材质与配色", category: "material" },
  { id: "readingTheme", label: "阅读纸页", category: "reading" },
  { id: "typography", label: "字体排版", category: "typography" },
  { id: "tabbarPack", label: "底栏样式", category: "tabbar" },
  { id: "actionIcons", label: "图标套件", category: "tabbar" },
  { id: "splashPack", label: "启动图集", category: "wallpaper" },
  { id: "shelfBanner", label: "书架横幅", category: "shelf" },
  { id: "cardWatermark", label: "纸纹与水印", category: "wallpaper" },
  { id: "avatarFrame", label: "头像边框", category: "shelf" },
  { id: "floorDivider", label: "楼层分隔", category: "bubble" },
  { id: "effects", label: "玻璃与光效", category: "material" },
  { id: "layoutPreset", label: "布局预设", category: "input" },
];

export const PALETTE_CATEGORIES = [
  { id: "material", label: "材质与配色" },
  { id: "wallpaper", label: "壁纸与水印" },
  { id: "shelf", label: "卡片与书架" },
  { id: "reading", label: "阅读纸页" },
  { id: "bubble", label: "气泡与分隔" },
  { id: "input", label: "输入胶囊" },
  { id: "tabbar", label: "底栏与图标" },
  { id: "typography", label: "字体排版" },
];

export function resolveSlots(themeId = "paper", overrides = {}) {
  const base = BASE_THEMES[themeId] || BASE_THEMES.paper;
  const resolved = {};
  for (const def of SLOT_DEFS) {
    const ov = overrides?.[def.id];
    const isOverride = ov && ov.source === "override" && ov.value != null;
    resolved[def.id] = {
      source: isOverride ? "override" : "theme",
      linked: ov?.linked !== false,
      value: isOverride
        ? { ...base.slots[def.id], ...ov.value }
        : { ...base.slots[def.id] },
    };
  }
  return { base, slots: resolved };
}

export function setSlotOverride(settings, slotId, patch) {
  if (!SLOT_DEFS.some((d) => d.id === slotId)) return null;
  const bag = (settings.slots ??= {});
  const cur = bag[slotId] || { source: "override", linked: true, value: {} };
  bag[slotId] = {
    source: "override",
    linked: cur.linked !== false,
    value: { ...(cur.value || {}), ...patch },
  };
  return bag[slotId];
}

export function resetSlotToTheme(settings, slotId) {
  if (!settings.slots) return;
  if (slotId) delete settings.slots[slotId];
  else settings.slots = {};
}
