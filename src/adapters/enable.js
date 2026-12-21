// The switch belongs to the host settings, outside the lifetime of a shell.
// A host-level extension unload removes it as well.
export function enableSwitch(enabled, change) {
  const panel = document.getElementById("extensions_settings");
  if (!panel) return;
  let input = document.getElementById("fl-enable");
  if (!input) {
    const label = document.createElement("label");
    label.id = "fl-setting";
    input = document.createElement("input");
    input.id = "fl-enable";
    input.type = "checkbox";
    label.append(input, " 启用 Folio");
    panel.prepend(label);
  }
  input.checked = enabled;
  input.onchange = () => change(input.checked);
}
