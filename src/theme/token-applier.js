// Applies 12+1 theme CSS tokens, 4-tier material presets, iOS blur downgrade,
// and single-active-theme ObjectURL cleanup.
import { MATERIALS, resolveSlots } from "./slot-registry.js";
import { applyTypography, removeTypography } from "./typography-engine.js";

function hexToRgba(hex, alpha) {
  const m = String(hex || "").match(/^#([0-9a-f]{6})$/i);
  if (!m) return "";
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

export function isTouchDevice() {
  if (typeof window === "undefined") return false;
  return (
    (window.navigator?.maxTouchPoints || 0) > 0 ||
    Boolean(window.matchMedia?.("(pointer: coarse)")?.matches)
  );
}

export function createTokenApplier() {
  const activeUrls = new Set();

  function trackObjectUrl(url) {
    if (url && typeof url === "string" && url.startsWith("blob:")) {
      activeUrls.add(url);
    }
    return url;
  }

  function revokeAllUrls() {
    for (const url of activeUrls) {
      try {
        URL.revokeObjectURL(url);
      } catch {
        // Ignore already-revoked URLs.
      }
    }
    activeUrls.clear();
  }

  function resolveMaterial(settings) {
    const id = settings.material || "liquid";
    const preset = MATERIALS.find((m) => m.id === id) || MATERIALS[0];
    const customFx = settings.slots?.effects?.value || {};
    let blur = id === "custom" ? Number(customFx.blur ?? preset.blur) : preset.blur;
    const opacity = id === "custom" ? Number(customFx.opacity ?? preset.opacity) : preset.opacity;
    const touch = isTouchDevice();
    // Auto-downgrade heavy blur radius on touch/iOS to prevent frame drops.
    if (touch && blur > 14) blur = 14;
    const modalBlur = touch ? Math.min(blur, 8) : Math.min(blur, 18);
    return {
      id: preset.id,
      blur: Math.max(0, Math.min(32, blur)),
      modalBlur,
      opacity: Math.max(0.45, Math.min(1, opacity)),
      specular: preset.specular,
    };
  }

  function apply({ host, settings, stageMode, reading = false }) {
    if (!host) return { surfaceHex: "#eef4fb" };
    const { base, slots } = resolveSlots(settings.themeId, settings.slots);
    const mat = resolveMaterial(settings);
    const palette = slots.palette.value;
    const accent =
      settings.accent && /^#[0-9a-f]{6}$/i.test(settings.accent)
        ? settings.accent
        : palette.accent;
    const surfaceHex = palette.bgPage || base.surfaceHex;
    const cardBase = base.dark ? "#202c3c" : "#ffffff";
    const bgCard =
      mat.id === "paper" ? (base.dark ? "#1b2430" : "#ffffff") : hexToRgba(cardBase, mat.opacity);

    host.dataset.flDark = base.dark ? "1" : "0";
    host.dataset.flMaterial = mat.id;
    host.dataset.flDivider = slots.floorDivider.value.style || "subtle";
    host.dataset.flAvatarFrame = slots.avatarFrame.value.style || "clean";
    host.dataset.flWidthMode = slots.readingTheme.value.widthMode || "centered";

    const s = host.style;
    s.setProperty("--fl-accent", accent);
    s.setProperty("--fl-bg-page", surfaceHex);
    s.setProperty("--fl-bg-card", bgCard);
    s.setProperty("--fl-blur", `${mat.blur}px`);
    s.setProperty("--fl-modal-blur", `${mat.modalBlur}px`);
    s.setProperty("--fl-watermark-opacity", String(slots.cardWatermark.value.opacity ?? 0));
    s.setProperty(
      "--fl-specular",
      mat.specular
        ? base.dark
          ? "inset 0 1px 0.5px rgba(255,255,255,0.2)"
          : "inset 0 1px 0.5px rgba(255,255,255,0.9)"
        : "none",
    );

    if (typeof document !== "undefined" && document.body) {
      document.body.dataset.flMaterial = mat.id;
      document.body.style.setProperty("--fl-blur", `${mat.blur}px`);
      document.body.style.setProperty("--fl-paper", surfaceHex);
    }

    applyTypography(slots.typography.value, palette.quote);
    stageMode?.(true, reading, base.dark, surfaceHex);
    return { surfaceHex, dark: base.dark, material: mat, slots };
  }

  function destroy() {
    revokeAllUrls();
    removeTypography();
    if (typeof document !== "undefined" && document.body) {
      delete document.body.dataset.flMaterial;
    }
  }

  return { apply, trackObjectUrl, revokeAllUrls, resolveMaterial, destroy };
}
