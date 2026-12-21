// Each subscription receives one invalidation per frame, including host events.
export function createStore(invalidate) {
  let frame = 0,
    closed = false;
  const state = {
    page: 0,
    slide: 0,
    quick: false,
    active: true,
    opening: false,
    reading:false,
  };
  return {
    state,
    set(patch) {
      Object.assign(state, patch);
      this.changed();
    },
    changed() {
      if (closed || frame || !state.active) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!closed && state.active) invalidate();
      });
    },
    destroy() {
      closed = true;
      cancelAnimationFrame(frame);
    },
  };
}
export function settingsFor(ctx) {
  const bag = ctx.extensionSettings ?? ctx.extension_settings;
  if (!bag) throw Error("当前酒馆没有提供扩展设置接口");
  const settings = (bag.st_folio ??= {});
  if (!settings.scope)
    settings.scope = Array.from(
      crypto.getRandomValues(new Uint32Array(4)),
    ).join("-");
  settings.enabled ??= true;
  settings.pins ??= [];
  settings.themeId ??= "paper";
  const save = () => {
    if (
      new TextEncoder().encode(JSON.stringify(settings)).byteLength >=
      20 * 1024
    )
      throw Error("Folio 设置已达 20 KB，请减少固定入口");
    ctx.saveSettingsDebounced?.();
  };
  return { settings, save };
}
