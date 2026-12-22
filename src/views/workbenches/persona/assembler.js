// Pure 3-layer Block-based User Persona assembler.
// Combines Core Base + Enabled Reusable Snippets + Per-Card One-Line Override
// without mutating the core base persona.
export function assemblePersona({
  baseText = "",
  snippets = [],
  enabledIds = [],
  cardOverride = "",
} = {}) {
  const enabledSet = new Set(enabledIds || []);
  const blocks = [];
  const base = String(baseText ?? "").trim();
  if (base) blocks.push(base);

  const selectedSnippets = (snippets || []).filter(
    (s) => s && !s.deleted && enabledSet.has(s.id) && String(s.text || "").trim(),
  );
  if (selectedSnippets.length) {
    blocks.push(
      selectedSnippets
        .map((s) => (s.label ? `【${s.label}】${s.text.trim()}` : s.text.trim()))
        .join("\n"),
    );
  }

  const override = String(cardOverride ?? "").trim();
  if (override) {
    blocks.push(`【本卡补充】${override}`);
  }

  return {
    fullText: blocks.join("\n\n"),
    deltaText: [
      ...selectedSnippets.map((s) => (s.label ? `【${s.label}】${s.text.trim()}` : s.text.trim())),
      ...(override ? [`【本卡补充】${override}`] : []),
    ].join("\n"),
    snippetCount: selectedSnippets.length,
    hasOverride: Boolean(override),
  };
}

export function injectPersonaDelta(ctx, deltaText) {
  if (typeof ctx?.setExtensionPrompt === "function") {
    ctx.setExtensionPrompt(
      "st_folio_persona_blocks",
      deltaText ? `[人设积木补充]\n${deltaText}` : "",
      1,
      2,
      false,
      0,
    );
    return Boolean(deltaText);
  }
  return false;
}
