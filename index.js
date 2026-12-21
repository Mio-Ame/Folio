// src/styles/stage.css
var stage_default = "/* Only the active session owns these light-DOM rules. */\nbody.fl-shell.fl-paper-base {\n  background-color: #eef4fb !important;\n  --fl-paper: #eef4fb;\n  --fl-tint: #ffffffab;\n  --fl-rule: #ffffffdc;\n  --fl-ink: #203550;\n  --fl-quiet: #546985;\n  --fl-quote: #286998;\n  --fl-sky: #cee2fa;\n  --fl-warm: #fff4de;\n}\nbody.fl-shell.fl-ink-base {\n  background-color: #131820 !important;\n  --fl-paper: #131820;\n  --fl-tint: #202c3cb8;\n  --fl-rule: #ffffff20;\n  --fl-ink: #e2ebf8;\n  --fl-quiet: #adc0da;\n  --fl-quote: #93c8f4;\n  --fl-sky: #243950;\n  --fl-warm: #242a34;\n}\nbody.fl-shell #top-bar,\nbody.fl-shell #top-settings-holder,\nbody.fl-shell #sheldheader,\nbody.fl-shell:not(.fl-reading) #sheld {\n  display: none !important;\n}\nbody.fl-shell #bg1 {\n  display: none !important;\n  visibility: hidden !important;\n}\nbody.fl-shell.fl-reading {\n  background-image:\n    radial-gradient(ellipse at 13% 13%, var(--fl-sky), transparent 55%),\n    radial-gradient(ellipse at 85% 5%, var(--fl-warm), transparent 42%) !important;\n  --fl-stage-left: calc(clamp(232px, 19vw, 284px) + 28px);\n  --fl-stage-right: 20px;\n  --fl-stage-top: calc(env(safe-area-inset-top, 0px) + 94px);\n  --fl-stage-bottom: calc(env(safe-area-inset-bottom, 0px) + 18px);\n}\nbody.fl-shell.fl-reading #sheld {\n  --sheldWidth: min(\n    100vw - var(--fl-stage-left) - var(--fl-stage-right),\n    930px\n  );\n  --SmartThemeBodyColor: var(--fl-ink);\n  --SmartThemeQuoteColor: var(--fl-quote);\n  --SmartThemeEmColor: var(--fl-quiet);\n  --SmartThemeUnderlineColor: var(--fl-quote);\n  --SmartThemeShadowColor: transparent;\n  --SmartThemeBorderColor: var(--fl-rule);\n  --SmartThemeBlurTintColor: var(--fl-tint);\n  --SmartThemeChatTintColor: transparent;\n  --SmartThemeUserMesBlurTintColor: #7dabdc17;\n  --SmartThemeBotMesBlurTintColor: transparent;\n  position: fixed !important;\n  inset: var(--fl-stage-top) var(--fl-stage-right) auto var(--fl-stage-left) !important;\n  display: flex !important;\n  width: var(--sheldWidth) !important;\n  height: calc(\n    100dvh - var(--fl-stage-top) - var(--fl-stage-bottom)\n  ) !important;\n  min-height: 0 !important;\n  max-height: none !important;\n  max-width: none !important;\n  margin: 0 auto !important;\n  padding: 0 !important;\n  transform: none !important;\n  resize: none !important;\n  overflow: visible;\n  color: var(--fl-ink);\n  background: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  gap: 12px;\n}\nbody.fl-shell.fl-reading #sheld :is(#chat, #send_form) {\n  color: var(--fl-ink);\n  border-radius: 23px !important;\n  background: var(--fl-tint) !important;\n  border: 1px solid var(--fl-rule) !important;\n  box-shadow:\n    0 4px 22px #18375a0b,\n    inset 0 1px var(--fl-rule) !important;\n  backdrop-filter: blur(20px) saturate(145%);\n  -webkit-backdrop-filter: blur(20px) saturate(145%);\n  text-shadow: none;\n}\nbody.fl-shell.fl-reading #sheld #chat {\n  flex: 1 1 auto;\n  max-height: none !important;\n  min-height: 0;\n  padding: 14px clamp(10px, 2.6vw, 36px);\n  scrollbar-width: thin;\n  overscroll-behavior: contain;\n}\nbody.fl-shell.fl-reading #sheld #form_sheld {\n  flex: none;\n  margin: 0;\n}\nbody.fl-shell.fl-reading #sheld #send_form {\n  padding: 4px 9px;\n}\nbody.fl-shell.fl-reading #sheld #send_textarea {\n  color: var(--fl-ink);\n  background: transparent;\n  max-height: 32dvh;\n}\nbody.fl-shell.fl-reading #sheld #send_textarea::placeholder {\n  color: var(--fl-quiet);\n}\n@media (max-width: 1023px) {\n  body.fl-shell.fl-reading {\n    --fl-stage-left: max(10px, env(safe-area-inset-left));\n    --fl-stage-right: max(10px, env(safe-area-inset-right));\n    --fl-stage-top: calc(env(safe-area-inset-top, 0px) + 73px);\n    --fl-stage-bottom: calc(env(safe-area-inset-bottom, 0px) + 10px);\n  }\n  body.fl-shell.fl-reading #sheld {\n    gap: 8px;\n  }\n  body.fl-shell.fl-reading #sheld #chat {\n    padding: 8px 4px;\n  }\n  body.fl-shell.fl-reading #sheld #send_form {\n    padding: 2px 4px;\n  }\n}\n";

// src/adapters/stage.js
function installStage(signal, css) {
  const style = document.createElement("style");
  style.id = "fl-stage-style";
  style.textContent = css;
  document.head.append(style);
  const body = document.body;
  const tauri = window.__TAURI_RUNNING__ || window.__TAURI_INTERNALS__ || window.__TAURI__;
  let last = "";
  let backdrop;
  function render(active2, reading, dark) {
    const next = active2 ? dark ? "fl-ink-base" : "fl-paper-base" : "";
    body.classList.toggle("fl-shell", active2);
    body.classList.toggle("fl-reading", active2 && reading);
    if (next === last) return;
    last = next;
    body.classList.toggle("fl-ink-base", next === "fl-ink-base");
    body.classList.toggle("fl-paper-base", next === "fl-paper-base");
    if (!tauri) return;
    backdrop ??= import("/scripts/window-backdrop.js");
    backdrop.then((module) => module.applyWindowBackdrop?.()).catch(() => {
    });
  }
  signal.addEventListener(
    "abort",
    () => {
      render(false, false, false);
      style.remove();
    },
    { once: true }
  );
  return render;
}
async function jumpToFloor(ctx, index, signal) {
  if (!Number.isInteger(index) || index < 0 || !ctx.chat?.[index])
    throw Error("\u8BE5\u697C\u5C42\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u76EE\u5F55");
  const find2 = () => document.querySelector('#chat .mes[mesid="' + index + '"]');
  if (!find2()) {
    if (ctx.scrollToMessage) await ctx.scrollToMessage(index);
    else {
      const mod = await import("/script.js");
      const first = Number(
        document.querySelector("#chat .mes[mesid]")?.getAttribute("mesid")
      );
      if (first > index && !signal.aborted)
        await mod.showMoreMessages?.(first - index);
    }
  }
  if (signal.aborted) return;
  const node = find2();
  if (!node) throw Error("\u5F53\u524D\u9152\u9986\u5C1A\u672A\u52A0\u8F7D\u6B64\u697C\u5C42");
  node.scrollIntoView({ block: "center", behavior: "instant" });
}

// src/adapters/enable.js
function enableSwitch(enabled2, change) {
  const panel = document.getElementById("extensions_settings");
  if (!panel) return;
  let input = document.getElementById("fl-enable");
  if (!input) {
    const label = document.createElement("label");
    label.id = "fl-setting";
    input = document.createElement("input");
    input.id = "fl-enable";
    input.type = "checkbox";
    label.append(input, " \u542F\u7528 Folio");
    panel.prepend(label);
  }
  input.checked = enabled2;
  input.onchange = () => change(input.checked);
}

// src/assets/icons-phosphor.svg
var icons_phosphor_default = '<svg xmlns="http://www.w3.org/2000/svg" id="fl-sprite" width="0" height="0" style="position:absolute" aria-hidden="true"><!--MIT License\r\n\r\nCopyright (c) 2023 Phosphor Icons\r\n\r\nPermission is hereby granted, free of charge, to any person obtaining a copy\r\nof this software and associated documentation files (the "Software"), to deal\r\nin the Software without restriction, including without limitation the rights\r\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\r\ncopies of the Software, and to permit persons to whom the Software is\r\nfurnished to do so, subject to the following conditions:\r\n\r\nThe above copyright notice and this permission notice shall be included in all\r\ncopies or substantial portions of the Software.\r\n\r\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\r\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\r\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\r\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\r\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\r\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\r\nSOFTWARE.\r\n--><symbol id="fl-i-house" viewBox="0 0 256 256" fill="currentColor"><path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/></symbol>\n<symbol id="fl-i-house-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,120v96a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V164a4,4,0,0,0-4-4H108a4,4,0,0,0-4,4v52a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V120a16,16,0,0,1,4.69-11.31l80-80a16,16,0,0,1,22.62,0l80,80A16,16,0,0,1,224,120Z"/></symbol>\n<symbol id="fl-i-library" viewBox="0 0 256 256" fill="currentColor"><path d="M231.65,194.55,198.46,36.75a16,16,0,0,0-19-12.39L132.65,34.42a16.08,16.08,0,0,0-12.3,19l33.19,157.8A16,16,0,0,0,169.16,224a16.25,16.25,0,0,0,3.38-.36l46.81-10.06A16.09,16.09,0,0,0,231.65,194.55ZM136,50.15c0-.06,0-.09,0-.09l46.8-10,3.33,15.87L139.33,66Zm6.62,31.47,46.82-10.05,3.34,15.9L146,97.53Zm6.64,31.57,46.82-10.06,13.3,63.24-46.82,10.06ZM216,197.94l-46.8,10-3.33-15.87L212.67,182,216,197.85C216,197.91,216,197.94,216,197.94ZM104,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32ZM56,48h48V64H56Zm0,32h48v96H56Zm48,128H56V192h48v16Z"/></symbol>\n<symbol id="fl-i-library-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M231.65,194.55,198.46,36.75a16,16,0,0,0-19-12.39L132.65,34.42a16.08,16.08,0,0,0-12.3,19l33.19,157.8A16,16,0,0,0,169.16,224a16.25,16.25,0,0,0,3.38-.36l46.81-10.06A16.09,16.09,0,0,0,231.65,194.55ZM136,50.15c0-.06,0-.09,0-.09l46.8-10,3.33,15.87L139.33,66Zm10,47.38-3.35-15.9,46.82-10.06,3.34,15.9Zm70,100.41-46.8,10-3.33-15.87L212.67,182,216,197.85C216,197.91,216,197.94,216,197.94ZM104,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32ZM56,48h48V64H56Zm48,160H56V192h48v16Z"/></symbol>\n<symbol id="fl-i-chart-column" viewBox="0 0 256 256" fill="currentColor"><path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/></symbol>\n<symbol id="fl-i-chart-column-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1,0-16h8V136a8,8,0,0,1,8-8H72a8,8,0,0,1,8,8v64H96V88a8,8,0,0,1,8-8h32a8,8,0,0,1,8,8V200h16V40a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8V200h8A8,8,0,0,1,232,208Z"/></symbol>\n<symbol id="fl-i-user-round" viewBox="0 0 256 256" fill="currentColor"><path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z"/></symbol>\n<symbol id="fl-i-user-round-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M230.93,220a8,8,0,0,1-6.93,4H32a8,8,0,0,1-6.92-12c15.23-26.33,38.7-45.21,66.09-54.16a72,72,0,1,1,73.66,0c27.39,8.95,50.86,27.83,66.09,54.16A8,8,0,0,1,230.93,220Z"/></symbol>\n<symbol id="fl-i-layout-grid" viewBox="0 0 256 256" fill="currentColor"><path d="M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z"/></symbol>\n<symbol id="fl-i-layout-grid-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z"/></symbol>\n<symbol id="fl-i-panels-top-left" viewBox="0 0 256 256" fill="currentColor"><path d="M104,32H64A16,16,0,0,0,48,48V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32Zm0,176H64V48h40ZM192,32H152a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,192,32Zm0,176H152V48h40Z"/></symbol>\n<symbol id="fl-i-panels-top-left-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M120,48V208a16,16,0,0,1-16,16H64a16,16,0,0,1-16-16V48A16,16,0,0,1,64,32h40A16,16,0,0,1,120,48Zm72-16H152a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,192,32Z"/></symbol>\n<symbol id="fl-i-list" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></symbol>\n<symbol id="fl-i-list-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM192,184H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Z"/></symbol>\n<symbol id="fl-i-library-big" viewBox="0 0 256 256" fill="currentColor"><path d="M231.65,194.55,198.46,36.75a16,16,0,0,0-19-12.39L132.65,34.42a16.08,16.08,0,0,0-12.3,19l33.19,157.8A16,16,0,0,0,169.16,224a16.25,16.25,0,0,0,3.38-.36l46.81-10.06A16.09,16.09,0,0,0,231.65,194.55ZM136,50.15c0-.06,0-.09,0-.09l46.8-10,3.33,15.87L139.33,66Zm6.62,31.47,46.82-10.05,3.34,15.9L146,97.53Zm6.64,31.57,46.82-10.06,13.3,63.24-46.82,10.06ZM216,197.94l-46.8,10-3.33-15.87L212.67,182,216,197.85C216,197.91,216,197.94,216,197.94ZM104,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32ZM56,48h48V64H56Zm0,32h48v96H56Zm48,128H56V192h48v16Z"/></symbol>\n<symbol id="fl-i-library-big-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M231.65,194.55,198.46,36.75a16,16,0,0,0-19-12.39L132.65,34.42a16.08,16.08,0,0,0-12.3,19l33.19,157.8A16,16,0,0,0,169.16,224a16.25,16.25,0,0,0,3.38-.36l46.81-10.06A16.09,16.09,0,0,0,231.65,194.55ZM136,50.15c0-.06,0-.09,0-.09l46.8-10,3.33,15.87L139.33,66Zm10,47.38-3.35-15.9,46.82-10.06,3.34,15.9Zm70,100.41-46.8,10-3.33-15.87L212.67,182,216,197.85C216,197.91,216,197.94,216,197.94ZM104,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32ZM56,48h48V64H56Zm48,160H56V192h48v16Z"/></symbol>\n<symbol id="fl-i-chevron-right" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></symbol>\n<symbol id="fl-i-chevron-right-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z"/></symbol>\n<symbol id="fl-i-toggle-right" viewBox="0 0 256 256" fill="currentColor"><path d="M176,56H80a72,72,0,0,0,0,144h96a72,72,0,0,0,0-144Zm0,128H80A56,56,0,0,1,80,72h96a56,56,0,0,1,0,112Zm0-96a40,40,0,1,0,40,40A40,40,0,0,0,176,88Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,176,152Z"/></symbol>\n<symbol id="fl-i-toggle-right-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M176,56H80a72,72,0,0,0,0,144h96a72,72,0,0,0,0-144Zm0,112a40,40,0,1,1,40-40A40,40,0,0,1,176,168Z"/></symbol>\n<symbol id="fl-i-toggle-left" viewBox="0 0 256 256" fill="currentColor"><path d="M176,56H80a72,72,0,0,0,0,144h96a72,72,0,0,0,0-144Zm0,128H80A56,56,0,0,1,80,72h96a56,56,0,0,1,0,112ZM80,88a40,40,0,1,0,40,40A40,40,0,0,0,80,88Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,80,152Z"/></symbol>\n<symbol id="fl-i-toggle-left-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M176,56H80a72,72,0,0,0,0,144h96a72,72,0,0,0,0-144ZM80,168a40,40,0,1,1,40-40A40,40,0,0,1,80,168Z"/></symbol>\n<symbol id="fl-i-book-open" viewBox="0 0 256 256" fill="currentColor"><path d="M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"/></symbol>\n<symbol id="fl-i-book-open-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M240,56V200a8,8,0,0,1-8,8H160a24,24,0,0,0-24,23.94,7.9,7.9,0,0,1-5.12,7.55A8,8,0,0,1,120,232a24,24,0,0,0-24-24H24a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H88a32,32,0,0,1,32,32v87.73a8.17,8.17,0,0,0,7.47,8.25,8,8,0,0,0,8.53-8V80a32,32,0,0,1,32-32h64A8,8,0,0,1,240,56Z"/></symbol>\n<symbol id="fl-i-settings" viewBox="0 0 256 256" fill="currentColor"><path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/></symbol>\n<symbol id="fl-i-settings-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M237.94,107.21a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A111.92,111.92,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.63a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z"/></symbol>\n<symbol id="fl-i-search" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/></symbol>\n<symbol id="fl-i-search-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M168,112a56,56,0,1,1-56-56A56,56,0,0,1,168,112Zm61.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88,88,0,1,1,11.32-11.31l50.06,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z"/></symbol>\n<symbol id="fl-i-sun" viewBox="0 0 256 256" fill="currentColor"><path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/></symbol>\n<symbol id="fl-i-sun-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/></symbol>\n<symbol id="fl-i-moon" viewBox="0 0 256 256" fill="currentColor"><path d="M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"/></symbol>\n<symbol id="fl-i-moon-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z"/></symbol>\n<symbol id="fl-i-arrow-left" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></symbol>\n<symbol id="fl-i-arrow-left-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H120v64a8,8,0,0,1-13.66,5.66l-72-72a8,8,0,0,1,0-11.32l72-72A8,8,0,0,1,120,56v64h96A8,8,0,0,1,224,128Z"/></symbol>\n<symbol id="fl-i-circle-ellipsis" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></symbol>\n<symbol id="fl-i-circle-ellipsis-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V96A16,16,0,0,0,224,80ZM60,140a12,12,0,1,1,12-12A12,12,0,0,1,60,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,128,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,196,140Z"/></symbol>\n<symbol id="fl-i-palette" viewBox="0 0 256 256" fill="currentColor"><path d="M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89Zm13,93.71A15.89,15.89,0,0,1,198.21,160H152a32,32,0,0,0-32,32,16,16,0,0,1-21.31,15.07C62.49,194.3,40,164,40,128a88,88,0,0,1,87.09-88h.9a88.35,88.35,0,0,1,88,87.25A88.86,88.86,0,0,1,213.81,147.6ZM140,76a12,12,0,1,1-12-12A12,12,0,0,1,140,76ZM96,100A12,12,0,1,1,84,88,12,12,0,0,1,96,100Zm0,56a12,12,0,1,1-12-12A12,12,0,0,1,96,156Zm88-56a12,12,0,1,1-12-12A12,12,0,0,1,184,100Z"/></symbol>\n<symbol id="fl-i-palette-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89ZM84,168a12,12,0,1,1,12-12A12,12,0,0,1,84,168Zm0-56a12,12,0,1,1,12-12A12,12,0,0,1,84,112Zm44-24a12,12,0,1,1,12-12A12,12,0,0,1,128,88Zm44,24a12,12,0,1,1,12-12A12,12,0,0,1,172,112Z"/></symbol>\n<symbol id="fl-i-stack" viewBox="0 0 256 256" fill="currentColor"><path d="M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z"/></symbol>\n<symbol id="fl-i-stack-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M220,169.09l-92,53.65L36,169.09A8,8,0,0,0,28,182.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,169.09Z"/><path d="M220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09Z"/><path d="M28,86.91l96,56a8,8,0,0,0,8.06,0l96-56a8,8,0,0,0,0-13.82l-96-56a8,8,0,0,0-8.06,0l-96,56a8,8,0,0,0,0,13.82Z"/></symbol>\n<symbol id="fl-i-clock" viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z"/></symbol>\n<symbol id="fl-i-clock-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z"/></symbol>\n<symbol id="fl-i-hourglass" viewBox="0 0 256 256" fill="currentColor"><path d="M200,75.64V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V76a16.07,16.07,0,0,0,6.4,12.8L114.67,128,62.4,167.2A16.07,16.07,0,0,0,56,180v36a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V180.36a16.09,16.09,0,0,0-6.35-12.77L141.27,128l52.38-39.6A16.05,16.05,0,0,0,200,75.64ZM184,216H72V180l56-42,56,42.35Zm0-140.36L128,118,72,76V40H184Z"/></symbol>\n<symbol id="fl-i-hourglass-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M200,75.64V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V76a16.08,16.08,0,0,0,6.41,12.8L114.67,128,62.4,167.2A16.07,16.07,0,0,0,56,180v36a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V180.36a16,16,0,0,0-6.36-12.77L141.26,128l52.38-39.59A16.05,16.05,0,0,0,200,75.64Z"/></symbol>\n<symbol id="fl-i-calendar-check" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-38.34-85.66a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L116,164.69l42.34-42.35A8,8,0,0,1,169.66,122.34Z"/></symbol>\n<symbol id="fl-i-calendar-check-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM169.66,133.66l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L116,164.69l42.34-42.35a8,8,0,0,1,11.32,11.32ZM48,80V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80Z"/></symbol>\n<symbol id="fl-i-pen-nib" viewBox="0 0 256 256" fill="currentColor"><path d="M248,92.68a15.86,15.86,0,0,0-4.69-11.31L174.63,12.68a16,16,0,0,0-22.63,0L123.57,41.11l-58,21.77A16.06,16.06,0,0,0,55.35,75.23L32.11,214.68A8,8,0,0,0,40,224a8.4,8.4,0,0,0,1.32-.11l139.44-23.24a16,16,0,0,0,12.35-10.17l21.77-58L243.31,104A15.87,15.87,0,0,0,248,92.68Zm-69.87,92.19L63.32,204l47.37-47.37a28,28,0,1,0-11.32-11.32L52,192.7,71.13,77.86,126,57.29,198.7,130ZM112,132a12,12,0,1,1,12,12A12,12,0,0,1,112,132Zm96-15.32L139.31,48l24-24L232,92.68Z"/></symbol>\n<symbol id="fl-i-pen-nib-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M243.31,81.36,174.63,12.68a16,16,0,0,0-22.63,0L123.56,41.12l-58,21.76A16,16,0,0,0,55.36,75.23L34.59,199.83a4,4,0,0,0,6.77,3.49l57-57a23.85,23.85,0,0,1-2.29-12.08,24,24,0,1,1,13.6,23.4l-57,57a4,4,0,0,0,3.49,6.77l124.61-20.77a16,16,0,0,0,12.35-10.16l21.77-58.07L243.31,104a16,16,0,0,0,0-22.63ZM208,116.68,139.32,48l24-24L232,92.68Z"/></symbol>\n<symbol id="fl-i-chevron-left" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></symbol>\n<symbol id="fl-i-chevron-left-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M168,48V208a8,8,0,0,1-13.66,5.66l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,168,48Z"/></symbol>\n<symbol id="fl-i-arrow-right" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></symbol>\n<symbol id="fl-i-arrow-right-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72A8,8,0,0,1,136,200V136H40a8,8,0,0,1,0-16h96V56a8,8,0,0,1,13.66-5.66l72,72A8,8,0,0,1,221.66,133.66Z"/></symbol>\n<symbol id="fl-i-book-bookmark" viewBox="0 0 256 256" fill="currentColor"><path d="M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24ZM120,40h48v72L148.79,97.6a8,8,0,0,0-9.6,0L120,112Zm80,144H72a31.82,31.82,0,0,0-16,4.29V56A16,16,0,0,1,72,40h32v88a8,8,0,0,0,12.8,6.4L144,114l27.21,20.4A8,8,0,0,0,176,136a8,8,0,0,0,8-8V40h16Z"/></symbol>\n<symbol id="fl-i-book-bookmark-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24Zm-24,96-25.61-19.2a4,4,0,0,0-4.8,0L128,120V40h56Z"/></symbol>\n<symbol id="fl-i-cat" viewBox="0 0 256 256" fill="currentColor"><path d="M96,140a12,12,0,1,1-12-12A12,12,0,0,1,96,140Zm76-12a12,12,0,1,0,12,12A12,12,0,0,0,172,128Zm60-80v88c0,52.93-46.65,96-104,96S24,188.93,24,136V48A16,16,0,0,1,51.31,36.69c.14.14.26.27.38.41L69,57a111.22,111.22,0,0,1,118.1,0L204.31,37.1c.12-.14.24-.27.38-.41A16,16,0,0,1,232,48Zm-16,0-21.56,24.8A8,8,0,0,1,183.63,74,88.86,88.86,0,0,0,168,64.75V88a8,8,0,1,1-16,0V59.05a97.43,97.43,0,0,0-16-2.72V88a8,8,0,1,1-16,0V56.33a97.43,97.43,0,0,0-16,2.72V88a8,8,0,1,1-16,0V64.75A88.86,88.86,0,0,0,72.37,74a8,8,0,0,1-10.81-1.17L40,48v88c0,41.66,35.21,76,80,79.67V195.31l-13.66-13.66a8,8,0,0,1,11.32-11.31L128,180.68l10.34-10.34a8,8,0,0,1,11.32,11.31L136,195.31v20.36c44.79-3.69,80-38,80-79.67Z"/></symbol>\n<symbol id="fl-i-cat-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M222.83,33.54a16,16,0,0,0-18.14,3.15c-.14.14-.26.27-.38.41L187.05,57A111.28,111.28,0,0,0,69,57L51.69,37.1c-.12-.14-.24-.27-.38-.41a16,16,0,0,0-18.14-3.15A16.4,16.4,0,0,0,24,48.46V136c0,49,40.06,89.63,91.56,95.32a4,4,0,0,0,4.44-4v-32l-13.42-13.43a8.22,8.22,0,0,1-.41-11.37,8,8,0,0,1,11.49-.18L128,180.68l10.34-10.35a8,8,0,0,1,11.49.18,8.22,8.22,0,0,1-.41,11.37L136,195.31v32a4,4,0,0,0,4.44,4C191.94,225.62,232,185,232,136V48.46A16.4,16.4,0,0,0,222.83,33.54ZM84,152a12,12,0,1,1,12-12A12,12,0,0,1,84,152Zm20-64a8,8,0,1,1-16,0V69a8,8,0,0,1,16,0Zm32,0a8,8,0,1,1-16,0V64a8,8,0,0,1,16,0Zm16,0V69a8,8,0,0,1,16,0V88a8,8,0,1,1-16,0Zm20,64a12,12,0,1,1,12-12A12,12,0,0,1,172,152Z"/></symbol>\n<symbol id="fl-i-sliders-horizontal" viewBox="0 0 256 256" fill="currentColor"><path d="M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z"/></symbol>\n<symbol id="fl-i-sliders-horizontal-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M32,80a8,8,0,0,1,8-8H77.17a28,28,0,0,1,53.66,0H216a8,8,0,0,1,0,16H130.83a28,28,0,0,1-53.66,0H40A8,8,0,0,1,32,80Zm184,88H194.83a28,28,0,0,0-53.66,0H40a8,8,0,0,0,0,16H141.17a28,28,0,0,0,53.66,0H216a8,8,0,0,0,0-16Z"/></symbol>\n<symbol id="fl-i-ellipsis" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></symbol>\n<symbol id="fl-i-ellipsis-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V96A16,16,0,0,0,224,80ZM60,140a12,12,0,1,1,12-12A12,12,0,0,1,60,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,128,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,196,140Z"/></symbol>\n<symbol id="fl-i-star" viewBox="0 0 256 256" fill="currentColor"><path d="M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z"/></symbol>\n<symbol id="fl-i-star-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z"/></symbol>\n<symbol id="fl-i-calendar-days" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z"/></symbol>\n<symbol id="fl-i-calendar-days-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,48H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24Z"/></symbol>\n<symbol id="fl-i-users" viewBox="0 0 256 256" fill="currentColor"><path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/></symbol>\n<symbol id="fl-i-users-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M164.47,195.63a8,8,0,0,1-6.7,12.37H10.23a8,8,0,0,1-6.7-12.37,95.83,95.83,0,0,1,47.22-37.71,60,60,0,1,1,66.5,0A95.83,95.83,0,0,1,164.47,195.63Zm87.91-.15a95.87,95.87,0,0,0-47.13-37.56A60,60,0,0,0,144.7,54.59a4,4,0,0,0-1.33,6A75.83,75.83,0,0,1,147,150.53a4,4,0,0,0,1.07,5.53,112.32,112.32,0,0,1,29.85,30.83,23.92,23.92,0,0,1,3.65,16.47,4,4,0,0,0,3.95,4.64h60.3a8,8,0,0,0,7.73-5.93A8.22,8.22,0,0,0,252.38,195.48Z"/></symbol>\n<symbol id="fl-i-book-image" viewBox="0 0 256 256" fill="currentColor"><path d="M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24Zm-8,160H72a31.82,31.82,0,0,0-16,4.29V56A16,16,0,0,1,72,40H200Z"/></symbol>\n<symbol id="fl-i-book-image-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216,32V192a8,8,0,0,1-8,8H72a16,16,0,0,0-16,16H192a8,8,0,0,1,0,16H48a8,8,0,0,1-8-8V56A32,32,0,0,1,72,24H208A8,8,0,0,1,216,32Z"/></symbol>\n<symbol id="fl-i-panel-bottom" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM80,84A12,12,0,1,1,68,72,12,12,0,0,1,80,84Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,120,84Z"/></symbol>\n<symbol id="fl-i-panel-bottom-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM68,96A12,12,0,1,1,80,84,12,12,0,0,1,68,96Zm40,0a12,12,0,1,1,12-12A12,12,0,0,1,108,96Z"/></symbol>\n<symbol id="fl-i-image" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V158.75l-26.07-26.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L40,149.37V56ZM40,172l52-52,80,80H40Zm176,28H194.63l-36-36,20-20L216,181.38V200ZM144,100a12,12,0,1,1,12,12A12,12,0,0,1,144,100Z"/></symbol>\n<symbol id="fl-i-image-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM156,88a12,12,0,1,1-12,12A12,12,0,0,1,156,88Zm60,112H40V160.69l46.34-46.35a8,8,0,0,1,11.32,0h0L165,181.66a8,8,0,0,0,11.32-11.32l-17.66-17.65L173,138.34a8,8,0,0,1,11.31,0L216,170.07V200Z"/></symbol>\n<symbol id="fl-i-gallery-horizontal" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V184h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM72,56H216v62.75l-10.07-10.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L72,109.37ZM184,200H40V88H56v80a16,16,0,0,0,16,16H184Zm32-32H72V132l36-36,49.66,49.66a8,8,0,0,0,11.31,0L194.63,120,216,141.38V168ZM160,84a12,12,0,1,1,12,12A12,12,0,0,1,160,84Z"/></symbol>\n<symbol id="fl-i-gallery-horizontal-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V184h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM172,72a12,12,0,1,1-12,12A12,12,0,0,1,172,72Zm12,128H40V88H56v80a16,16,0,0,0,16,16H184Zm32-32H72V120.69l30.34-30.35a8,8,0,0,1,11.32,0L163.31,140,189,114.34a8,8,0,0,1,11.31,0L216,130.07V168Z"/></symbol>\n<symbol id="fl-i-droplet" viewBox="0 0 256 256" fill="currentColor"><path d="M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z"/></symbol>\n<symbol id="fl-i-droplet-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75Zm9.85,105.59a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z"/></symbol>\n<symbol id="fl-i-circle-user-round" viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/></symbol>\n<symbol id="fl-i-circle-user-round-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z"/></symbol>\n<symbol id="fl-i-separator-horizontal" viewBox="0 0 256 256" fill="currentColor"><path d="M214.64,41.36a32,32,0,0,0-50.2,38.89L80.25,164.44a32.06,32.06,0,0,0-38.89,4.94h0a32,32,0,1,0,50.2,6.37l84.19-84.19a32,32,0,0,0,38.89-50.2Zm-139.33,162a16,16,0,0,1-22.64-22.64h0a16,16,0,0,1,22.63,0h0A16,16,0,0,1,75.31,203.33Zm128-128a16,16,0,1,1,0-22.63A16,16,0,0,1,203.33,75.3Z"/></symbol>\n<symbol id="fl-i-separator-horizontal-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M211.81,83.79a28,28,0,0,1-33.12,4.83L88.62,178.69a28,28,0,1,1-44.43-6.48h0a28,28,0,0,1,33.12-4.83l90.07-90.07a28,28,0,1,1,44.43,6.48Z"/></symbol>\n<symbol id="fl-i-sparkles" viewBox="0 0 256 256" fill="currentColor"><path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/></symbol>\n<symbol id="fl-i-sparkles-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z"/></symbol>\n<symbol id="fl-i-paper-plane-tilt" viewBox="0 0 256 256" fill="currentColor"><path d="M227.32,28.68a16,16,0,0,0-15.66-4.08l-.15,0L19.57,82.84a16,16,0,0,0-2.49,29.8L102,154l41.3,84.87A15.86,15.86,0,0,0,157.74,248q.69,0,1.38-.06a15.88,15.88,0,0,0,14-11.51l58.2-191.94c0-.05,0-.1,0-.15A16,16,0,0,0,227.32,28.68ZM157.83,231.85l-.05.14,0-.07-40.06-82.3,48-48a8,8,0,0,0-11.31-11.31l-48,48L24.08,98.25l-.07,0,.14,0L216,40Z"/></symbol>\n<symbol id="fl-i-paper-plane-tilt-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M231.4,44.34s0,.1,0,.15l-58.2,191.94a15.88,15.88,0,0,1-14,11.51q-.69.06-1.38.06a15.86,15.86,0,0,1-14.42-9.15L107,164.15a4,4,0,0,1,.77-4.58l57.92-57.92a8,8,0,0,0-11.31-11.31L96.43,148.26a4,4,0,0,1-4.58.77L17.08,112.64a16,16,0,0,1,2.49-29.8l191.94-58.2.15,0A16,16,0,0,1,231.4,44.34Z"/></symbol>\n<symbol id="fl-i-type" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></symbol>\n<symbol id="fl-i-type-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M200,156c0,6.5-7.33,12-16,12s-16-5.5-16-12,7.33-12,16-12S200,149.5,200,156ZM232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM143.37,172.88l-44-104a8,8,0,0,0-14.74,0l-44,104a8,8,0,0,0,14.74,6.24L66.84,152h50.32l11.47,27.12a8,8,0,0,0,14.74-6.24ZM216,124c0-15.44-14.36-28-32-28a34.86,34.86,0,0,0-20.78,6.68,8,8,0,0,0,9.56,12.83A18.84,18.84,0,0,1,184,112c8.56,0,15.8,5.36,16,11.76v8A35.24,35.24,0,0,0,184,128c-17.64,0-32,12.56-32,28s14.36,28,32,28a35.13,35.13,0,0,0,16.93-4.26A8,8,0,0,0,216,176ZM73.61,136h36.78L92,92.53Z"/></symbol>\n<symbol id="fl-i-refresh-cw" viewBox="0 0 256 256" fill="currentColor"><path d="M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h28.69L182.06,73.37a79.56,79.56,0,0,0-56.13-23.43h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27a96,96,0,0,1,135,.79L208,76.69V48a8,8,0,0,1,16,0ZM186.41,183.29a80,80,0,0,1-112.47-.66L59.31,168H88a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V179.31l14.63,14.63A95.43,95.43,0,0,0,130,222.06h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z"/></symbol>\n<symbol id="fl-i-refresh-cw-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1-5.66-13.66L180.65,72a79.48,79.48,0,0,0-54.72-22.09h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27,96,96,0,0,1,192,60.7l18.36-18.36A8,8,0,0,1,224,48ZM186.41,183.29A80,80,0,0,1,75.35,184l18.31-18.31A8,8,0,0,0,88,152H40a8,8,0,0,0-8,8v48a8,8,0,0,0,13.66,5.66L64,195.3a95.42,95.42,0,0,0,66,26.76h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z"/></symbol>\n<symbol id="fl-i-notebook-pen" viewBox="0 0 256 256" fill="currentColor"><path d="M168,128a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,128Zm-8,24H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16ZM216,40V200a32,32,0,0,1-32,32H72a32,32,0,0,1-32-32V40a8,8,0,0,1,8-8H72V24a8,8,0,0,1,16,0v8h32V24a8,8,0,0,1,16,0v8h32V24a8,8,0,0,1,16,0v8h24A8,8,0,0,1,216,40Zm-16,8H184v8a8,8,0,0,1-16,0V48H136v8a8,8,0,0,1-16,0V48H88v8a8,8,0,0,1-16,0V48H56V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16Z"/></symbol>\n<symbol id="fl-i-notebook-pen-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H184V24a8,8,0,0,0-16,0v8H136V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48a8,8,0,0,0-8,8V200a32,32,0,0,0,32,32H184a32,32,0,0,0,32-32V40A8,8,0,0,0,208,32ZM120,56a8,8,0,0,1,16,0v8a8,8,0,0,1-16,0ZM80,72a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0v8A8,8,0,0,1,80,72Zm80,96H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm24-72a8,8,0,0,1-16,0V56a8,8,0,0,1,16,0Z"/></symbol>\n<symbol id="fl-i-folder-tree" viewBox="0 0 256 256" fill="currentColor"><path d="M160,112h48a16,16,0,0,0,16-16V48a16,16,0,0,0-16-16H160a16,16,0,0,0-16,16V64H128a24,24,0,0,0-24,24v32H72v-8A16,16,0,0,0,56,96H24A16,16,0,0,0,8,112v32a16,16,0,0,0,16,16H56a16,16,0,0,0,16-16v-8h32v32a24,24,0,0,0,24,24h16v16a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V160a16,16,0,0,0-16-16H160a16,16,0,0,0-16,16v16H128a8,8,0,0,1-8-8V88a8,8,0,0,1,8-8h16V96A16,16,0,0,0,160,112ZM56,144H24V112H56v32Zm104,16h48v48H160Zm0-112h48V96H160Z"/></symbol>\n<symbol id="fl-i-folder-tree-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M144,96V80H128a8,8,0,0,0-8,8v80a8,8,0,0,0,8,8h16V160a16,16,0,0,1,16-16h48a16,16,0,0,1,16,16v48a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V192H128a24,24,0,0,1-24-24V136H72v8a16,16,0,0,1-16,16H24A16,16,0,0,1,8,144V112A16,16,0,0,1,24,96H56a16,16,0,0,1,16,16v8h32V88a24,24,0,0,1,24-24h16V48a16,16,0,0,1,16-16h48a16,16,0,0,1,16,16V96a16,16,0,0,1-16,16H160A16,16,0,0,1,144,96Z"/></symbol>\n<symbol id="fl-i-history" viewBox="0 0 256 256" fill="currentColor"><path d="M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z"/></symbol>\n<symbol id="fl-i-history-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128A96,96,0,0,1,62.11,197.82a8,8,0,1,1,11-11.64A80,80,0,1,0,71.43,71.43C67.9,75,64.58,78.51,61.35,82L77.66,98.34A8,8,0,0,1,72,112H32a8,8,0,0,1-8-8V64a8,8,0,0,1,13.66-5.66L50,70.7c3.22-3.49,6.54-7,10.06-10.55A96,96,0,0,1,224,128ZM128,72a8,8,0,0,0-8,8v48a8,8,0,0,0,3.88,6.86l40,24a8,8,0,1,0,8.24-13.72L136,123.47V80A8,8,0,0,0,128,72Z"/></symbol>\n<symbol id="fl-i-notebook" viewBox="0 0 256 256" fill="currentColor"><path d="M184,112a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h64A8,8,0,0,1,184,112Zm-8,24H112a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm48-88V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM48,208H72V48H48Zm160,0V48H88V208H208Z"/></symbol>\n<symbol id="fl-i-notebook-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM80,208H48V48H80Zm96-56H112a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H112a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z"/></symbol>\n<symbol id="fl-i-blend" viewBox="0 0 256 256" fill="currentColor"><path d="M174.63,81.37a80,80,0,1,0-93.26,93.26,80,80,0,1,0,93.26-93.26ZM100.69,136,120,155.31A63.48,63.48,0,0,1,96,160,63.48,63.48,0,0,1,100.69,136Zm33.75,11.13-25.57-25.57a64.65,64.65,0,0,1,12.69-12.69l25.57,25.57A64.65,64.65,0,0,1,134.44,147.13ZM155.31,120,136,100.69A63.48,63.48,0,0,1,160,96,63.48,63.48,0,0,1,155.31,120ZM32,96a64,64,0,0,1,126-16A80.08,80.08,0,0,0,80.05,158,64.11,64.11,0,0,1,32,96ZM160,224A64.11,64.11,0,0,1,98,176,80.08,80.08,0,0,0,176,98,64,64,0,0,1,160,224Z"/></symbol>\n<symbol id="fl-i-blend-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M174.63,81.37a80,80,0,1,0-93.26,93.26,80,80,0,1,0,93.26-93.26ZM32,96a64,64,0,0,1,126-16A80.08,80.08,0,0,0,80.05,158,64.11,64.11,0,0,1,32,96ZM160,224A64.11,64.11,0,0,1,98,176,80.08,80.08,0,0,0,176,98,64,64,0,0,1,160,224Z"/></symbol>\n<symbol id="fl-i-plug" viewBox="0 0 256 256" fill="currentColor"><path d="M237.66,66.34a8,8,0,0,0-11.32,0L192,100.69,155.31,64l34.35-34.34a8,8,0,1,0-11.32-11.32L144,52.69,117.66,26.34a8,8,0,0,0-11.32,11.32L112.69,44l-53,53a40,40,0,0,0,0,56.57l15.71,15.71L26.34,218.34a8,8,0,0,0,11.32,11.32l49.09-49.09,15.71,15.71a40,40,0,0,0,56.57,0l53-53,6.34,6.35a8,8,0,0,0,11.32-11.32L203.31,112l34.35-34.34A8,8,0,0,0,237.66,66.34ZM147.72,185a24,24,0,0,1-33.95,0L71,142.23a24,24,0,0,1,0-33.95l53-53L200.69,132Z"/></symbol>\n<symbol id="fl-i-plug-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M237.66,77.66,203.31,112l26.35,26.34a8,8,0,0,1-11.32,11.32L212,143.31l-53,53a40,40,0,0,1-56.57,0L86.75,180.57,37.66,229.66a8,8,0,0,1-11.32-11.32l49.09-49.09L59.72,153.54a40,40,0,0,1,0-56.57l53-53-6.35-6.34a8,8,0,0,1,11.32-11.32L144,52.69l34.34-34.35a8,8,0,1,1,11.32,11.32L155.31,64,192,100.69l34.34-34.35a8,8,0,0,1,11.32,11.32Z"/></symbol>\n<symbol id="fl-i-headphones" viewBox="0 0 256 256" fill="currentColor"><path d="M201.89,54.66A103.43,103.43,0,0,0,128.79,24H128A104,104,0,0,0,24,128v56a24,24,0,0,0,24,24H64a24,24,0,0,0,24-24V144a24,24,0,0,0-24-24H40.36A88,88,0,0,1,128,40h.67a87.71,87.71,0,0,1,87,80H192a24,24,0,0,0-24,24v40a24,24,0,0,0,24,24h16a24,24,0,0,0,24-24V128A103.41,103.41,0,0,0,201.89,54.66ZM64,136a8,8,0,0,1,8,8v40a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V136Zm152,48a8,8,0,0,1-8,8H192a8,8,0,0,1-8-8V144a8,8,0,0,1,8-8h24Z"/></symbol>\n<symbol id="fl-i-headphones-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M232,128v56a24,24,0,0,1-24,24H192a24,24,0,0,1-24-24V144a24,24,0,0,1,24-24h23.65a87.71,87.71,0,0,0-87-80H128a88,88,0,0,0-87.64,80H64a24,24,0,0,1,24,24v40a24,24,0,0,1-24,24H48a24,24,0,0,1-24-24V128A104.11,104.11,0,0,1,201.89,54.66,103.41,103.41,0,0,1,232,128Z"/></symbol>\n<symbol id="fl-i-blocks" viewBox="0 0 256 256" fill="currentColor"><path d="M220.27,158.54a8,8,0,0,0-7.7-.46,20,20,0,1,1,0-36.16A8,8,0,0,0,224,114.69V72a16,16,0,0,0-16-16H171.78a35.36,35.36,0,0,0,.22-4,36.11,36.11,0,0,0-11.36-26.24,36,36,0,0,0-60.55,23.62,36.56,36.56,0,0,0,.14,6.62H64A16,16,0,0,0,48,72v32.22a35.36,35.36,0,0,0-4-.22,36.12,36.12,0,0,0-26.24,11.36,35.7,35.7,0,0,0-9.69,27,36.08,36.08,0,0,0,33.31,33.6,35.68,35.68,0,0,0,6.62-.14V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V165.31A8,8,0,0,0,220.27,158.54ZM208,208H64V165.31a8,8,0,0,0-11.43-7.23,20,20,0,1,1,0-36.16A8,8,0,0,0,64,114.69V72h46.69a8,8,0,0,0,7.23-11.43,20,20,0,1,1,36.16,0A8,8,0,0,0,161.31,72H208v32.23a35.68,35.68,0,0,0-6.62-.14A36,36,0,0,0,204,176a35.36,35.36,0,0,0,4-.22Z"/></symbol>\n<symbol id="fl-i-blocks-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M165.78,224H208a16,16,0,0,0,16-16V170.35A8,8,0,0,0,212.94,163a23.37,23.37,0,0,1-8.94,1.77c-13.23,0-24-11.1-24-24.73s10.77-24.73,24-24.73a23.37,23.37,0,0,1,8.94,1.77A8,8,0,0,0,224,109.65V72a16,16,0,0,0-16-16H171.78a35.36,35.36,0,0,0,.22-4,36,36,0,0,0-72,0,35.36,35.36,0,0,0,.22,4H64A16,16,0,0,0,48,72v32.22a35.36,35.36,0,0,0-4-.22,36,36,0,0,0,0,72,35.36,35.36,0,0,0,4-.22V208a16,16,0,0,0,16,16h42.22"/></symbol>\n<symbol id="fl-i-book-marked" viewBox="0 0 256 256" fill="currentColor"><path d="M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24ZM120,40h48v72L148.79,97.6a8,8,0,0,0-9.6,0L120,112Zm80,144H72a31.82,31.82,0,0,0-16,4.29V56A16,16,0,0,1,72,40h32v88a8,8,0,0,0,12.8,6.4L144,114l27.21,20.4A8,8,0,0,0,176,136a8,8,0,0,0,8-8V40h16Z"/></symbol>\n<symbol id="fl-i-book-marked-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24Zm-24,96-25.61-19.2a4,4,0,0,0-4.8,0L128,120V40h56Z"/></symbol>\n<symbol id="fl-i-scroll-text" viewBox="0 0 256 256" fill="currentColor"><path d="M96,104a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H104A8,8,0,0,1,96,104Zm8,40h64a8,8,0,0,0,0-16H104a8,8,0,0,0,0,16Zm128,48a32,32,0,0,1-32,32H88a32,32,0,0,1-32-32V64a16,16,0,0,0-32,0c0,5.74,4.83,9.62,4.88,9.66h0A8,8,0,0,1,24,88a7.89,7.89,0,0,1-4.79-1.61h0C18.05,85.54,8,77.61,8,64A32,32,0,0,1,40,32H176a32,32,0,0,1,32,32V168h8a8,8,0,0,1,4.8,1.6C222,170.46,232,178.39,232,192ZM96.26,173.48A8.07,8.07,0,0,1,104,168h88V64a16,16,0,0,0-16-16H67.69A31.71,31.71,0,0,1,72,64V192a16,16,0,0,0,32,0c0-5.74-4.83-9.62-4.88-9.66A7.82,7.82,0,0,1,96.26,173.48ZM216,192a12.58,12.58,0,0,0-3.23-8h-94a26.92,26.92,0,0,1,1.21,8,31.82,31.82,0,0,1-4.29,16H200A16,16,0,0,0,216,192Z"/></symbol>\n<symbol id="fl-i-scroll-text-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M220.8,169.6A8,8,0,0,0,216,168h-8V64a32,32,0,0,0-32-32H40A32,32,0,0,0,8,64C8,77.61,18.05,85.54,19.2,86.4h0A7.89,7.89,0,0,0,24,88a8,8,0,0,0,4.87-14.33h0C28.83,73.62,24,69.74,24,64a16,16,0,0,1,32,0V192a32,32,0,0,0,32,32H200a32,32,0,0,0,32-32C232,178.39,222,170.46,220.8,169.6ZM104,96h64a8,8,0,0,1,0,16H104a8,8,0,0,1,0-16Zm-8,40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H104A8,8,0,0,1,96,136Zm104,72H107.71A31.82,31.82,0,0,0,112,192a26.92,26.92,0,0,0-1.21-8h102a12.58,12.58,0,0,1,3.23,8A16,16,0,0,1,200,208Z"/></symbol>\n<symbol id="fl-i-shield-check" viewBox="0 0 256 256" fill="currentColor"><path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/></symbol>\n<symbol id="fl-i-shield-check-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm-34.32,69.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z"/></symbol>\n<symbol id="fl-i-info" viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z"/></symbol>\n<symbol id="fl-i-info-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm-4,48a12,12,0,1,1-12,12A12,12,0,0,1,124,72Zm12,112a16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40a8,8,0,0,1,0,16Z"/></symbol>\n<symbol id="fl-i-link" viewBox="0 0 256 256" fill="currentColor"><path d="M240,88.23a54.43,54.43,0,0,1-16,37L189.25,160a54.27,54.27,0,0,1-38.63,16h-.05A54.63,54.63,0,0,1,96,119.84a8,8,0,0,1,16,.45A38.62,38.62,0,0,0,150.58,160h0a38.39,38.39,0,0,0,27.31-11.31l34.75-34.75a38.63,38.63,0,0,0-54.63-54.63l-11,11A8,8,0,0,1,135.7,59l11-11A54.65,54.65,0,0,1,224,48,54.86,54.86,0,0,1,240,88.23ZM109,185.66l-11,11A38.41,38.41,0,0,1,70.6,208h0a38.63,38.63,0,0,1-27.29-65.94L78,107.31A38.63,38.63,0,0,1,144,135.71a8,8,0,0,0,16,.45A54.86,54.86,0,0,0,144,96a54.65,54.65,0,0,0-77.27,0L32,130.75A54.62,54.62,0,0,0,70.56,224h0a54.28,54.28,0,0,0,38.64-16l11-11A8,8,0,0,0,109,185.66Z"/></symbol>\n<symbol id="fl-i-link-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM115.7,192.49a43.31,43.31,0,0,1-55-66.43l25.37-25.37a43.35,43.35,0,0,1,61.25,0,42.9,42.9,0,0,1,9.95,15.43,8,8,0,1,1-15,5.6A27.33,27.33,0,0,0,97.37,112L72,137.37a27.32,27.32,0,0,0,34.68,41.91,8,8,0,1,1,9,13.21Zm79.61-62.55-25.37,25.37A43,43,0,0,1,139.32,168h0a43.35,43.35,0,0,1-40.53-28.12,8,8,0,1,1,15-5.6A27.35,27.35,0,0,0,139.28,152h0a27.14,27.14,0,0,0,19.32-8L184,118.63a27.32,27.32,0,0,0-34.68-41.91,8,8,0,1,1-9-13.21,43.32,43.32,0,0,1,55,66.43Z"/></symbol>\n<symbol id="fl-i-bookmark" viewBox="0 0 256 256" fill="currentColor"><path d="M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,16V161.57l-51.77-32.35a8,8,0,0,0-8.48,0L72,161.56V48ZM132.23,177.22a8,8,0,0,0-8.48,0L72,209.57V180.43l56-35,56,35v29.14Z"/></symbol>\n<symbol id="fl-i-bookmark-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32ZM132.23,177.22a8,8,0,0,0-8.48,0L72,209.57V180.43l56-35,56,35v29.14Z"/></symbol>\n<symbol id="fl-i-chevron-down" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></symbol>\n<symbol id="fl-i-chevron-down-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z"/></symbol>\n<symbol id="fl-i-layers" viewBox="0 0 256 256" fill="currentColor"><path d="M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z"/></symbol>\n<symbol id="fl-i-layers-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M220,169.09l-92,53.65L36,169.09A8,8,0,0,0,28,182.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,169.09Z"/><path d="M220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09Z"/><path d="M28,86.91l96,56a8,8,0,0,0,8.06,0l96-56a8,8,0,0,0,0-13.82l-96-56a8,8,0,0,0-8.06,0l-96,56a8,8,0,0,0,0,13.82Z"/></symbol>\n<symbol id="fl-i-plus" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></symbol>\n<symbol id="fl-i-plus-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z"/></symbol>\n<symbol id="fl-i-menu" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></symbol>\n<symbol id="fl-i-menu-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM192,184H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Z"/></symbol>\n<symbol id="fl-i-pen" viewBox="0 0 256 256" fill="currentColor"><path d="M227.32,73.37,182.63,28.69a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31l83.67-83.66,3.48,13.9-36.8,36.79a8,8,0,0,0,11.31,11.32l40-40a8,8,0,0,0,2.11-7.6l-6.9-27.61L227.32,96A16,16,0,0,0,227.32,73.37ZM48,179.31,76.69,208H48Zm48,25.38L51.31,160,136,75.31,180.69,120Zm96-96L147.32,64l24-24L216,84.69Z"/></symbol>\n<symbol id="fl-i-pen-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M227.32,73.37,182.63,28.69a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31l83.67-83.66,3.48,13.9-36.8,36.79a8,8,0,0,0,11.31,11.32l40-40a8,8,0,0,0,2.11-7.6l-6.9-27.61L227.32,96A16,16,0,0,0,227.32,73.37ZM192,108.69,147.32,64l24-24L216,84.69Z"/></symbol>\n<symbol id="fl-i-step-forward" viewBox="0 0 256 256" fill="currentColor"><path d="M200,32a8,8,0,0,0-8,8v69.23L72.43,34.45A15.95,15.95,0,0,0,48,47.88V208.12a16,16,0,0,0,24.43,13.43L192,146.77V216a8,8,0,0,0,16,0V40A8,8,0,0,0,200,32ZM64,207.93V48.05l127.84,80Z"/></symbol>\n<symbol id="fl-i-step-forward-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,40V216a8,8,0,0,1-16,0V146.77L72.43,221.55A15.95,15.95,0,0,1,48,208.12V47.88A15.95,15.95,0,0,1,72.43,34.45L192,109.23V40a8,8,0,0,1,16,0Z"/></symbol>\n<symbol id="fl-i-stop" viewBox="0 0 256 256" fill="currentColor"><path d="M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z"/></symbol>\n<symbol id="fl-i-stop-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z"/></symbol>\n<symbol id="fl-i-send" viewBox="0 0 256 256" fill="currentColor"><path d="M227.32,28.68a16,16,0,0,0-15.66-4.08l-.15,0L19.57,82.84a16,16,0,0,0-2.49,29.8L102,154l41.3,84.87A15.86,15.86,0,0,0,157.74,248q.69,0,1.38-.06a15.88,15.88,0,0,0,14-11.51l58.2-191.94c0-.05,0-.1,0-.15A16,16,0,0,0,227.32,28.68ZM157.83,231.85l-.05.14,0-.07-40.06-82.3,48-48a8,8,0,0,0-11.31-11.31l-48,48L24.08,98.25l-.07,0,.14,0L216,40Z"/></symbol>\n<symbol id="fl-i-send-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M231.4,44.34s0,.1,0,.15l-58.2,191.94a15.88,15.88,0,0,1-14,11.51q-.69.06-1.38.06a15.86,15.86,0,0,1-14.42-9.15L107,164.15a4,4,0,0,1,.77-4.58l57.92-57.92a8,8,0,0,0-11.31-11.31L96.43,148.26a4,4,0,0,1-4.58.77L17.08,112.64a16,16,0,0,1,2.49-29.8l191.94-58.2.15,0A16,16,0,0,1,231.4,44.34Z"/></symbol>\n<symbol id="fl-i-x" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></symbol>\n<symbol id="fl-i-x-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></symbol>\n<symbol id="fl-i-check" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></symbol>\n<symbol id="fl-i-check-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z"/></symbol>\n<symbol id="fl-i-eye-off" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></symbol>\n<symbol id="fl-i-eye-off-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M96.68,57.87a4,4,0,0,1,2.08-6.6A130.13,130.13,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41a8,8,0,0,1,0,6.5c-.35.79-8.82,19.57-27.65,38.4q-4.28,4.26-8.79,8.07a4,4,0,0,1-5.55-.36ZM213.92,210.62a8,8,0,1,1-11.84,10.76L180,197.13A127.21,127.21,0,0,1,128,208c-34.88,0-66.57-13.26-91.66-38.34C17.51,150.83,9,132.05,8.69,131.26a8,8,0,0,1,0-6.5C9,124,17.51,105.18,36.34,86.35a135,135,0,0,1,25-19.78L42.08,45.38A8,8,0,1,1,53.92,34.62Zm-65.49-48.25-52.69-58a40,40,0,0,0,52.69,58Z"/></symbol>\n<symbol id="fl-i-log-out" viewBox="0 0 256 256" fill="currentColor"><path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/></symbol>\n<symbol id="fl-i-log-out-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40A8,8,0,0,0,176,88v32H112a8,8,0,0,0,0,16h64v32a8,8,0,0,0,13.66,5.66l40-40A8,8,0,0,0,229.66,122.34Z"/></symbol>\n<symbol id="fl-i-rotate-ccw" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></symbol>\n<symbol id="fl-i-rotate-ccw-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L60.63,81.29l17,17A8,8,0,0,1,72,112H24a8,8,0,0,1-8-8V56A8,8,0,0,1,29.66,50.3L49.31,70,60.25,60A96,96,0,0,1,224,128Z"/></symbol>\n<symbol id="fl-i-arrow-up" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></symbol>\n<symbol id="fl-i-arrow-up-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M207.39,115.06A8,8,0,0,1,200,120H136v96a8,8,0,0,1-16,0V120H56a8,8,0,0,1-5.66-13.66l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,207.39,115.06Z"/></symbol>\n<symbol id="fl-i-arrow-down" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></symbol>\n<symbol id="fl-i-arrow-down-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72A8,8,0,0,1,56,136h64V40a8,8,0,0,1,16,0v96h64a8,8,0,0,1,5.66,13.66Z"/></symbol>\n<symbol id="fl-i-file" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z"/></symbol>\n<symbol id="fl-i-file-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM152,88V44l44,44Z"/></symbol>\n<symbol id="fl-i-memory" viewBox="0 0 256 256" fill="currentColor"><path d="M232,56H24A16,16,0,0,0,8,72V200a8,8,0,0,0,16,0V184H40v16a8,8,0,0,0,16,0V184H72v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V72A16,16,0,0,0,232,56ZM24,72H232v96H24Zm88,80a8,8,0,0,0,8-8V96a8,8,0,0,0-8-8H48a8,8,0,0,0-8,8v48a8,8,0,0,0,8,8ZM56,104h48v32H56Zm88,48h64a8,8,0,0,0,8-8V96a8,8,0,0,0-8-8H144a8,8,0,0,0-8,8v48A8,8,0,0,0,144,152Zm8-48h48v32H152Z"/></symbol>\n<symbol id="fl-i-memory-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M232,56H24A16,16,0,0,0,8,72V200a8,8,0,0,0,16,0V184H40v16a8,8,0,0,0,16,0V184H72v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V72A16,16,0,0,0,232,56ZM208,96v48H144V96Zm-96,0v48H48V96Z"/></symbol>\n<symbol id="fl-i-download" viewBox="0 0 256 256" fill="currentColor"><path d="M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0-11.32-11.32L136,124.69V32a8,8,0,0,0-16,0v92.69L93.66,98.34a8,8,0,0,0-11.32,11.32Z"/></symbol>\n<symbol id="fl-i-download-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z"/></symbol>\n<symbol id="fl-i-function" viewBox="0 0 256 256" fill="currentColor"><path d="M208,40a8,8,0,0,1-8,8H170.71a24,24,0,0,0-23.62,19.71L137.59,120H184a8,8,0,0,1,0,16H134.68l-10,55.16A40,40,0,0,1,85.29,224H56a8,8,0,0,1,0-16H85.29a24,24,0,0,0,23.62-19.71l9.5-52.29H72a8,8,0,0,1,0-16h49.32l10-55.16A40,40,0,0,1,170.71,32H200A8,8,0,0,1,208,40Z"/></symbol>\n<symbol id="fl-i-function-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM176,72H159.92a16,16,0,0,0-15.73,13l-6.55,35H168a8,8,0,0,1,0,16H134.64l-7.11,37.9A32,32,0,0,1,96.08,200H80a8,8,0,0,1,0-16H96.08A16,16,0,0,0,111.81,171L118.36,136H88a8,8,0,0,1,0-16h33.36l7.11-37.9A32,32,0,0,1,159.92,56H176a8,8,0,0,1,0,16Z"/></symbol>\n<symbol id="fl-i-resize" viewBox="0 0 256 256" fill="currentColor"><path d="M136,112H48a8,8,0,0,0-8,8v88a8,8,0,0,0,8,8h88a8,8,0,0,0,8-8V120A8,8,0,0,0,136,112Zm-8,88H56V128h72Zm88-16v16a16,16,0,0,1-16,16H176a8,8,0,0,1,0-16h24V184a8,8,0,0,1,16,0Zm0-72v32a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm0-56V72a8,8,0,0,1-16,0V56H184a8,8,0,0,1,0-16h16A16,16,0,0,1,216,56Zm-64-8a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,48ZM40,80V56A16,16,0,0,1,56,40H72a8,8,0,0,1,0,16H56V80a8,8,0,0,1-16,0Z"/></symbol>\n<symbol id="fl-i-resize-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M144,120v88a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V120a8,8,0,0,1,8-8h88A8,8,0,0,1,144,120Zm64,56a8,8,0,0,0-8,8v16H176a8,8,0,0,0,0,16h24a16,16,0,0,0,16-16V184A8,8,0,0,0,208,176Zm0-72a8,8,0,0,0-8,8v32a8,8,0,0,0,16,0V112A8,8,0,0,0,208,104Zm-8-64H184a8,8,0,0,0,0,16h16V72a8,8,0,0,0,16,0V56A16,16,0,0,0,200,40Zm-56,0H112a8,8,0,0,0,0,16h32a8,8,0,0,0,0-16ZM48,88a8,8,0,0,0,8-8V56H72a8,8,0,0,0,0-16H56A16,16,0,0,0,40,56V80A8,8,0,0,0,48,88Z"/></symbol>\n<symbol id="fl-i-scroll" viewBox="0 0 256 256" fill="currentColor"><path d="M96,104a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H104A8,8,0,0,1,96,104Zm8,40h64a8,8,0,0,0,0-16H104a8,8,0,0,0,0,16Zm128,48a32,32,0,0,1-32,32H88a32,32,0,0,1-32-32V64a16,16,0,0,0-32,0c0,5.74,4.83,9.62,4.88,9.66h0A8,8,0,0,1,24,88a7.89,7.89,0,0,1-4.79-1.61h0C18.05,85.54,8,77.61,8,64A32,32,0,0,1,40,32H176a32,32,0,0,1,32,32V168h8a8,8,0,0,1,4.8,1.6C222,170.46,232,178.39,232,192ZM96.26,173.48A8.07,8.07,0,0,1,104,168h88V64a16,16,0,0,0-16-16H67.69A31.71,31.71,0,0,1,72,64V192a16,16,0,0,0,32,0c0-5.74-4.83-9.62-4.88-9.66A7.82,7.82,0,0,1,96.26,173.48ZM216,192a12.58,12.58,0,0,0-3.23-8h-94a26.92,26.92,0,0,1,1.21,8,31.82,31.82,0,0,1-4.29,16H200A16,16,0,0,0,216,192Z"/></symbol>\n<symbol id="fl-i-scroll-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M220.8,169.6A8,8,0,0,0,216,168h-8V64a32,32,0,0,0-32-32H40A32,32,0,0,0,8,64C8,77.61,18.05,85.54,19.2,86.4h0A7.89,7.89,0,0,0,24,88a8,8,0,0,0,4.87-14.33h0C28.83,73.62,24,69.74,24,64a16,16,0,0,1,32,0V192a32,32,0,0,0,32,32H200a32,32,0,0,0,32-32C232,178.39,222,170.46,220.8,169.6ZM104,96h64a8,8,0,0,1,0,16H104a8,8,0,0,1,0-16Zm-8,40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H104A8,8,0,0,1,96,136Zm104,72H107.71A31.82,31.82,0,0,0,112,192a26.92,26.92,0,0,0-1.21-8h102a12.58,12.58,0,0,1,3.23,8A16,16,0,0,1,200,208Z"/></symbol>\n<symbol id="fl-i-folders" viewBox="0 0 256 256" fill="currentColor"><path d="M224,64H154.67L126.93,43.2a16.12,16.12,0,0,0-9.6-3.2H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H192.89A15.13,15.13,0,0,0,208,200.89V184h16.89A15.13,15.13,0,0,0,240,168.89V80A16,16,0,0,0,224,64ZM192,200H40V88H85.33l29.87,22.4A8,8,0,0,0,120,112h72Zm32-32H208V112a16,16,0,0,0-16-16H122.67L94.93,75.2a16.12,16.12,0,0,0-9.6-3.2H72V56h45.33L147.2,78.4A8,8,0,0,0,152,80h72Z"/></symbol>\n<symbol id="fl-i-folders-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,64H154.67L126.93,43.2a16.12,16.12,0,0,0-9.6-3.2H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H192.89A15.13,15.13,0,0,0,208,200.89V184h16.89A15.13,15.13,0,0,0,240,168.89V80A16,16,0,0,0,224,64Zm0,104H208V112a16,16,0,0,0-16-16H122.67L94.93,75.2a16.12,16.12,0,0,0-9.6-3.2H72V56h45.33L147.2,78.4A8,8,0,0,0,152,80h72Z"/></symbol>\n<symbol id="fl-i-tag" viewBox="0 0 256 256" fill="currentColor"><path d="M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z"/></symbol>\n<symbol id="fl-i-tag-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63ZM84,96A12,12,0,1,1,96,84,12,12,0,0,1,84,96Z"/></symbol>\n<symbol id="fl-i-cards" viewBox="0 0 256 256" fill="currentColor"><path d="M184,72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V88A16,16,0,0,0,184,72Zm0,128H40V88H184V200ZM232,56V176a8,8,0,0,1-16,0V56H64a8,8,0,0,1,0-16H216A16,16,0,0,1,232,56Z"/></symbol>\n<symbol id="fl-i-cards-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M200,88V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V88A16,16,0,0,1,40,72H184A16,16,0,0,1,200,88Zm16-48H64a8,8,0,0,0,0,16H216V176a8,8,0,0,0,16,0V56A16,16,0,0,0,216,40Z"/></symbol>\n<symbol id="fl-i-chat" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H40A16,16,0,0,0,24,64V224a15.84,15.84,0,0,0,9.25,14.5A16.05,16.05,0,0,0,40,240a15.89,15.89,0,0,0,10.25-3.78l.09-.07L83,208H216a16,16,0,0,0,16-16V64A16,16,0,0,0,216,48ZM40,224h0ZM216,192H80a8,8,0,0,0-5.23,1.95L40,224V64H216Z"/></symbol>\n<symbol id="fl-i-chat-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M232,64V192a16,16,0,0,1-16,16H83l-32.6,28.16-.09.07A15.89,15.89,0,0,1,40,240a16.05,16.05,0,0,1-6.79-1.52A15.84,15.84,0,0,1,24,224V64A16,16,0,0,1,40,48H216A16,16,0,0,1,232,64Z"/></symbol>\n<symbol id="fl-i-puzzle-piece" viewBox="0 0 256 256" fill="currentColor"><path d="M220.27,158.54a8,8,0,0,0-7.7-.46,20,20,0,1,1,0-36.16A8,8,0,0,0,224,114.69V72a16,16,0,0,0-16-16H171.78a35.36,35.36,0,0,0,.22-4,36.11,36.11,0,0,0-11.36-26.24,36,36,0,0,0-60.55,23.62,36.56,36.56,0,0,0,.14,6.62H64A16,16,0,0,0,48,72v32.22a35.36,35.36,0,0,0-4-.22,36.12,36.12,0,0,0-26.24,11.36,35.7,35.7,0,0,0-9.69,27,36.08,36.08,0,0,0,33.31,33.6,35.68,35.68,0,0,0,6.62-.14V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V165.31A8,8,0,0,0,220.27,158.54ZM208,208H64V165.31a8,8,0,0,0-11.43-7.23,20,20,0,1,1,0-36.16A8,8,0,0,0,64,114.69V72h46.69a8,8,0,0,0,7.23-11.43,20,20,0,1,1,36.16,0A8,8,0,0,0,161.31,72H208v32.23a35.68,35.68,0,0,0-6.62-.14A36,36,0,0,0,204,176a35.36,35.36,0,0,0,4-.22Z"/></symbol>\n<symbol id="fl-i-puzzle-piece-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M165.78,224H208a16,16,0,0,0,16-16V170.35A8,8,0,0,0,212.94,163a23.37,23.37,0,0,1-8.94,1.77c-13.23,0-24-11.1-24-24.73s10.77-24.73,24-24.73a23.37,23.37,0,0,1,8.94,1.77A8,8,0,0,0,224,109.65V72a16,16,0,0,0-16-16H171.78a35.36,35.36,0,0,0,.22-4,36,36,0,0,0-72,0,35.36,35.36,0,0,0,.22,4H64A16,16,0,0,0,48,72v32.22a35.36,35.36,0,0,0-4-.22,36,36,0,0,0,0,72,35.36,35.36,0,0,0,4-.22V208a16,16,0,0,0,16,16h42.22"/></symbol>\n<symbol id="fl-i-arrow-square-out" viewBox="0 0 256 256" fill="currentColor"><path d="M224,104a8,8,0,0,1-16,0V59.32l-66.33,66.34a8,8,0,0,1-11.32-11.32L196.68,48H152a8,8,0,0,1,0-16h64a8,8,0,0,1,8,8Zm-40,24a8,8,0,0,0-8,8v72H48V80h72a8,8,0,0,0,0-16H48A16,16,0,0,0,32,80V208a16,16,0,0,0,16,16H176a16,16,0,0,0,16-16V136A8,8,0,0,0,184,128Z"/></symbol>\n<symbol id="fl-i-arrow-square-out-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M192,136v72a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V80A16,16,0,0,1,48,64h72a8,8,0,0,1,0,16H48V208H176V136a8,8,0,0,1,16,0Zm32-96a8,8,0,0,0-8-8H152a8,8,0,0,0-5.66,13.66L172.69,72l-42.35,42.34a8,8,0,0,0,11.32,11.32L184,83.31l26.34,26.35A8,8,0,0,0,224,104Z"/></symbol>\n<symbol id="fl-i-files" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,66.34l-40-40A8,8,0,0,0,168,24H88A16,16,0,0,0,72,40V56H56A16,16,0,0,0,40,72V216a16,16,0,0,0,16,16H168a16,16,0,0,0,16-16V200h16a16,16,0,0,0,16-16V72A8,8,0,0,0,213.66,66.34ZM168,216H56V72h76.69L168,107.31v84.53c0,.06,0,.11,0,.16s0,.1,0,.16V216Zm32-32H184V104a8,8,0,0,0-2.34-5.66l-40-40A8,8,0,0,0,136,56H88V40h76.69L200,75.31Zm-56-32a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h48A8,8,0,0,1,144,152Zm0,32a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h48A8,8,0,0,1,144,184Z"/></symbol>\n<symbol id="fl-i-files-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,66.34l-40-40A8,8,0,0,0,168,24H88A16,16,0,0,0,72,40V56H56A16,16,0,0,0,40,72V216a16,16,0,0,0,16,16H168a16,16,0,0,0,16-16V200h16a16,16,0,0,0,16-16V72A8,8,0,0,0,213.66,66.34ZM136,192H88a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm0-32H88a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm64,24H184V104a8,8,0,0,0-2.34-5.66l-40-40A8,8,0,0,0,136,56H88V40h76.69L200,75.31Z"/></symbol>\n<symbol id="fl-i-user-circle" viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/></symbol>\n<symbol id="fl-i-user-circle-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z"/></symbol>\n<symbol id="fl-i-books" viewBox="0 0 256 256" fill="currentColor"><path d="M231.65,194.55,198.46,36.75a16,16,0,0,0-19-12.39L132.65,34.42a16.08,16.08,0,0,0-12.3,19l33.19,157.8A16,16,0,0,0,169.16,224a16.25,16.25,0,0,0,3.38-.36l46.81-10.06A16.09,16.09,0,0,0,231.65,194.55ZM136,50.15c0-.06,0-.09,0-.09l46.8-10,3.33,15.87L139.33,66Zm6.62,31.47,46.82-10.05,3.34,15.9L146,97.53Zm6.64,31.57,46.82-10.06,13.3,63.24-46.82,10.06ZM216,197.94l-46.8,10-3.33-15.87L212.67,182,216,197.85C216,197.91,216,197.94,216,197.94ZM104,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32ZM56,48h48V64H56Zm0,32h48v96H56Zm48,128H56V192h48v16Z"/></symbol>\n<symbol id="fl-i-books-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M231.65,194.55,198.46,36.75a16,16,0,0,0-19-12.39L132.65,34.42a16.08,16.08,0,0,0-12.3,19l33.19,157.8A16,16,0,0,0,169.16,224a16.25,16.25,0,0,0,3.38-.36l46.81-10.06A16.09,16.09,0,0,0,231.65,194.55ZM136,50.15c0-.06,0-.09,0-.09l46.8-10,3.33,15.87L139.33,66Zm10,47.38-3.35-15.9,46.82-10.06,3.34,15.9Zm70,100.41-46.8,10-3.33-15.87L212.67,182,216,197.85C216,197.91,216,197.94,216,197.94ZM104,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32ZM56,48h48V64H56Zm48,160H56V192h48v16Z"/></symbol>\n<symbol id="fl-i-caret-up" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></symbol>\n<symbol id="fl-i-caret-up-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M215.39,163.06A8,8,0,0,1,208,168H48a8,8,0,0,1-5.66-13.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,215.39,163.06Z"/></symbol>\n<symbol id="fl-i-caret-down" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></symbol>\n<symbol id="fl-i-caret-down-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z"/></symbol>\n<symbol id="fl-i-images" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V184h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM72,56H216v62.75l-10.07-10.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L72,109.37ZM184,200H40V88H56v80a16,16,0,0,0,16,16H184Zm32-32H72V132l36-36,49.66,49.66a8,8,0,0,0,11.31,0L194.63,120,216,141.38V168ZM160,84a12,12,0,1,1,12,12A12,12,0,0,1,160,84Z"/></symbol>\n<symbol id="fl-i-images-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V184h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM172,72a12,12,0,1,1-12,12A12,12,0,0,1,172,72Zm12,128H40V88H56v80a16,16,0,0,0,16,16H184Zm32-32H72V120.69l30.34-30.35a8,8,0,0,1,11.32,0L163.31,140,189,114.34a8,8,0,0,1,11.31,0L216,130.07V168Z"/></symbol>\n<symbol id="fl-i-push-pin" viewBox="0 0 256 256" fill="currentColor"><path d="M235.32,81.37,174.63,20.69a16,16,0,0,0-22.63,0L98.37,74.49c-10.66-3.34-35-7.37-60.4,13.14a16,16,0,0,0-1.29,23.78L85,159.71,42.34,202.34a8,8,0,0,0,11.32,11.32L96.29,171l48.29,48.29A16,16,0,0,0,155.9,224c.38,0,.75,0,1.13,0a15.93,15.93,0,0,0,11.64-6.33c19.64-26.1,17.75-47.32,13.19-60L235.33,104A16,16,0,0,0,235.32,81.37ZM224,92.69h0l-57.27,57.46a8,8,0,0,0-1.49,9.22c9.46,18.93-1.8,38.59-9.34,48.62L48,100.08c12.08-9.74,23.64-12.31,32.48-12.31A40.13,40.13,0,0,1,96.81,91a8,8,0,0,0,9.25-1.51L163.32,32,224,92.68Z"/></symbol>\n<symbol id="fl-i-push-pin-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M235.33,104l-53.47,53.65c4.56,12.67,6.45,33.89-13.19,60A15.93,15.93,0,0,1,157,224c-.38,0-.75,0-1.13,0a16,16,0,0,1-11.32-4.69L96.29,171,53.66,213.66a8,8,0,0,1-11.32-11.32L85,159.71l-48.3-48.3A16,16,0,0,1,38,87.63c25.42-20.51,49.75-16.48,60.4-13.14L152,20.7a16,16,0,0,1,22.63,0l60.69,60.68A16,16,0,0,1,235.33,104Z"/></symbol></svg>';

// node_modules/@noble/hashes/_u64.js
var fromNumH = (n) => n / 2 ** 32 | 0;
var fromNumL = (n) => n >>> 0;
function setU64FromNum(view, byteOffset, n, isLE) {
  const h = fromNumH(n);
  const l = fromNumL(n);
  view.setUint32(byteOffset, isLE ? l : h, isLE);
  view.setUint32(byteOffset + 4, isLE ? h : l, isLE);
}

// node_modules/@noble/hashes/utils.js
function isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
var atitle = (title) => title ? `"${title}" ` : "";
function anumber(n, title = "") {
  if (typeof n !== "number")
    throw new TypeError(atitle(title) + "expected number, got " + typeof n);
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError(atitle(title) + "expected integer >= 0, got " + n);
  return n;
}
function abool(value, title = "") {
  if (typeof value !== "boolean")
    throw new TypeError(atitle(title) + "expected boolean, got type=" + typeof value);
  return value;
}
function abytes(value, length, title = "") {
  if (isBytes(value) && (length === void 0 || value.length === length))
    return value;
  if (length !== void 0)
    anumber(length, "length");
  const bytes = isBytes(value);
  const ofLen = length !== void 0 ? ` of length ${length}` : "";
  const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
  const message = atitle(title) + "expected Uint8Array" + ofLen + ", got " + got;
  if (!bytes)
    throw new TypeError(message);
  throw new RangeError(message);
}
function aexists(instance, checkFinished = true) {
  if (checkFinished !== true && checkFinished !== false)
    throw new TypeError('"checkFinished" expected boolean, got type=' + typeof checkFinished);
  if (instance.destroyed)
    throw new Error("hash was destroyed");
  if (checkFinished && instance.finished)
    throw new Error("digest() was already called");
}
function aoutput(out, instance) {
  abytes(out, void 0, "output");
  const min = instance.outputLen;
  if (!(out.length >= min)) {
    throw new RangeError('"output" expected length >= ' + min);
  }
}
function createView(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
var hasHexBuiltin = /* @__PURE__ */ (() => (
  // @ts-ignore
  typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
))();
var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i2) => i2.toString(16).padStart(2, "0"));
function bytesToHex(bytes) {
  abytes(bytes);
  if (hasHexBuiltin)
    return bytes.toHex();
  const batch = [];
  let hex = "";
  for (const byte of bytes) {
    batch.push(hexes[byte]);
    if (batch.length === 4096) {
      hex += batch.join("");
      batch.length = 0;
    }
  }
  return hex + batch.join("");
}
function _wrapShortHash(stateful, maxLen, direct, onlyDefaultOpts = false) {
  const U8_PROTOTYPE = Uint8Array.prototype;
  const GET_PROTOTYPE = Object.getPrototypeOf;
  const IS_VIEW = ArrayBuffer.isView;
  const HAS_OWN = Object.prototype.hasOwnProperty;
  const GET_TAG = Object.getOwnPropertyDescriptor(GET_PROTOTYPE(U8_PROTOTYPE), Symbol.toStringTag).get;
  const oneShot = (msg, opts) => (
    // These intrinsic checks cannot invoke input-controlled code: Proxies fail isView before
    // getPrototypeOf, while subclasses, Buffer, cross-realm views, and forged metadata stay on the
    // stateful path. Passing all checks guarantees a plain Uint8Array, so abytes(msg) is skipped.
    onlyDefaultOpts && opts !== void 0 || !IS_VIEW(msg) || GET_PROTOTYPE(msg) !== U8_PROTOTYPE || GET_TAG.call(msg) !== "Uint8Array" || HAS_OWN.call(msg, "length") || HAS_OWN.call(msg, "buffer") || HAS_OWN.call(msg, "byteOffset") || HAS_OWN.call(msg, "byteLength") || msg.length > maxLen ? stateful(msg, opts) : direct(msg, msg.length)
  );
  return Object.freeze(Object.assign(oneShot, stateful));
}
function _initHasher(hashC, hashCons, info) {
  const tmp = hashCons(void 0);
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.canXOF = tmp.canXOF;
  hashC.create = (opts) => hashCons(opts);
  if (info)
    Object.assign(hashC, info);
  return Object.freeze(hashC);
}
function _createHasher(hashCons, info) {
  const hashC = (msg, opts) => {
    const h = hashCons(opts);
    try {
      return h.update(msg).digest();
    } catch (error) {
      h.destroy();
      throw error;
    }
  };
  return _initHasher(hashC, hashCons, info);
}
var oidNist = (suffix) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, suffix])
});

// node_modules/@noble/hashes/_md.js
var HashMD = class {
  blockLen;
  outputLen;
  canXOF = false;
  padOffset;
  isLE;
  // For partial updates less than block size
  buffer;
  view;
  finished = false;
  length = 0;
  pos = 0;
  destroyed = false;
  constructor(blockLen, outputLen, padOffset, isLE) {
    anumber(blockLen, "blockLen");
    anumber(outputLen, "outputLen");
    anumber(padOffset, "padOffset");
    abool(isLE, "isLE");
    this.blockLen = blockLen;
    this.outputLen = outputLen;
    this.padOffset = padOffset;
    this.isLE = isLE;
    this.buffer = new Uint8Array(blockLen);
    this.view = createView(this.buffer);
  }
  update(data) {
    aexists(this);
    abytes(data);
    const { view, buffer, blockLen } = this;
    const len = data.length;
    let processed = false;
    for (let pos = 0; pos < len; ) {
      const take = Math.min(blockLen - this.pos, len - pos);
      if (take === blockLen) {
        if (len - pos < 2 * blockLen && data.byteLength - pos >= blockLen) {
          buffer.set(len === blockLen ? data : data.subarray(pos, pos + blockLen));
          this.process(view, 0);
          buffer.fill(0);
          pos += blockLen;
          processed = true;
          continue;
        }
        const dataView = createView(data);
        for (; blockLen <= len - pos; pos += blockLen)
          this.process(dataView, pos);
        processed = true;
        continue;
      }
      buffer.set(pos === 0 && take === len ? data : data.subarray(pos, pos + take), this.pos);
      this.pos += take;
      pos += take;
      if (this.pos === blockLen) {
        this.process(view, 0);
        this.pos = 0;
        processed = true;
      }
    }
    this.length += data.length;
    if (processed)
      this.roundClean();
    return this;
  }
  digestInto(out) {
    aexists(this);
    aoutput(out, this);
    this.finished = true;
    const { buffer, view, blockLen, isLE } = this;
    let { pos } = this;
    buffer[pos++] = 128;
    buffer.fill(0, pos);
    if (this.padOffset > blockLen - pos) {
      this.process(view, 0);
      buffer.fill(0);
    }
    setU64FromNum(view, blockLen - 8, this.length * 8, isLE);
    this.process(view, 0);
    this.roundClean();
    const len = this.outputLen;
    const outLen = len / 4;
    const state = this.get();
    if (len % 4 || outLen > state.length)
      throw new Error("invalid outputLen");
    for (let i2 = 0, p = 0; i2 < outLen; i2++, p += 4) {
      const w = state[i2];
      if (isLE) {
        out[p] = w;
        out[p + 1] = w >>> 8;
        out[p + 2] = w >>> 16;
        out[p + 3] = w >>> 24;
      } else {
        out[p] = w >>> 24;
        out[p + 1] = w >>> 16;
        out[p + 2] = w >>> 8;
        out[p + 3] = w;
      }
    }
  }
  digest() {
    const { buffer, outputLen } = this;
    this.digestInto(buffer);
    const res = buffer.slice(0, outputLen);
    this.destroy();
    return res;
  }
  _cloneIntoMeta(to) {
    const { buffer, length, finished, destroyed, pos } = this;
    to.destroyed = destroyed;
    to.finished = finished;
    to.length = length;
    to.pos = pos;
    if (pos)
      to.buffer.set(buffer);
    return to;
  }
  clone() {
    return this._cloneInto();
  }
};
function _primeRoots(out, fn, check) {
  let h = 0;
  for (let p = 2, i2 = 0; i2 < out.length; p++) {
    let d = 2;
    while (p % d)
      d++;
    if (d === p) {
      const w = fn(p) % 1 * 2 ** 32 | 0;
      out[i2++] = w;
      h = (h << 5) - h + w | 0;
    }
  }
  if (h !== check)
    throw new Error("invalid SHA2 constants");
  return out;
}
var SHA256_IV = /* @__PURE__ */ _primeRoots(
  /* @__PURE__ */ new Uint32Array(8),
  Math.sqrt,
  -1516613119
);

// node_modules/@noble/hashes/sha2.js
var SHA256_K = /* @__PURE__ */ _primeRoots(
  /* @__PURE__ */ new Int32Array(64),
  Math.cbrt,
  -366505483
);
var SHA256_W = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(64));
var sha256OneShotBusy = false;
function setBig32(out, pos, word2) {
  out[pos] = word2 >>> 24;
  out[pos + 1] = word2 >>> 16;
  out[pos + 2] = word2 >>> 8;
  out[pos + 3] = word2;
}
var SHA256_S = /* @__PURE__ */ new Int32Array(8);
function sha256Compress(S, W) {
  let A = S[0], B = S[1], C = S[2], D = S[3], E = S[4], F = S[5], G = S[6], H = S[7];
  let T1 = 0, T2 = 0;
  for (let i2 = 0; i2 < 64; i2 += 2) {
    const j = i2 & 15;
    let w0 = W[j];
    if (i2 >= 16) {
      const W15 = W[j + 1 & 15], W2 = W[j + 14 & 15];
      w0 = (w0 + ((W15 >>> 7 | W15 << 25) ^ (W15 >>> 18 | W15 << 14) ^ W15 >>> 3) | 0) + (W[j + 9 & 15] + ((W2 >>> 17 | W2 << 15) ^ (W2 >>> 19 | W2 << 13) ^ W2 >>> 10) | 0) | 0;
      W[j] = w0;
    }
    T1 = ((H + SHA256_K[i2] | 0) + w0 | 0) + (G ^ E & (F ^ G)) | 0;
    T1 = T1 + ((E >>> 6 | E << 26) ^ (E >>> 11 | E << 21) ^ (E >>> 25 | E << 7)) | 0;
    T2 = ((A >>> 2 | A << 30) ^ (A >>> 13 | A << 19) ^ (A >>> 22 | A << 10)) + (A & B ^ C & (A ^ B)) | 0;
    H = G;
    G = F;
    F = E;
    E = D + T1 | 0;
    D = C;
    C = B;
    B = A;
    A = T1 + T2 | 0;
    const j1 = i2 + 1 & 15;
    let w1 = W[j1];
    if (i2 >= 16) {
      const W15 = W[j1 + 1 & 15], W2 = W[j1 + 14 & 15];
      w1 = (w1 + ((W15 >>> 7 | W15 << 25) ^ (W15 >>> 18 | W15 << 14) ^ W15 >>> 3) | 0) + (W[j1 + 9 & 15] + ((W2 >>> 17 | W2 << 15) ^ (W2 >>> 19 | W2 << 13) ^ W2 >>> 10) | 0) | 0;
      W[j1] = w1;
    }
    T1 = ((H + SHA256_K[i2 + 1] | 0) + w1 | 0) + (G ^ E & (F ^ G)) | 0;
    T1 = T1 + ((E >>> 6 | E << 26) ^ (E >>> 11 | E << 21) ^ (E >>> 25 | E << 7)) | 0;
    T2 = ((A >>> 2 | A << 30) ^ (A >>> 13 | A << 19) ^ (A >>> 22 | A << 10)) + (A & B ^ C & (A ^ B)) | 0;
    H = G;
    G = F;
    F = E;
    E = D + T1 | 0;
    D = C;
    C = B;
    B = A;
    A = T1 + T2 | 0;
  }
  S[0] = A + S[0] | 0;
  S[1] = B + S[1] | 0;
  S[2] = C + S[2] | 0;
  S[3] = D + S[3] | 0;
  S[4] = E + S[4] | 0;
  S[5] = F + S[5] | 0;
  S[6] = G + S[6] | 0;
  S[7] = H + S[7] | 0;
}
function sha256OneShotCore(input, len, IV, outputLen, W, S) {
  S.set(IV);
  for (let start = 0; ; start += 64) {
    const blockLen = Math.min(64, Math.max(0, len - start));
    let pos = 0;
    for (; pos + 4 <= blockLen; pos += 4) {
      const offset = start + pos;
      W[pos >>> 2] = input[offset] << 24 | input[offset + 1] << 16 | input[offset + 2] << 8 | input[offset + 3];
    }
    for (let i2 = pos >>> 2; i2 < 16; i2++)
      W[i2] = 0;
    let word2 = 0;
    let shift = 24;
    for (; pos < blockLen; pos++, shift -= 8)
      word2 |= input[start + pos] << shift;
    if (len >= start && blockLen < 64)
      W[pos >>> 2] = word2 | 128 << shift;
    const last = len - start < 56;
    if (last)
      W[15] = len * 8;
    sha256Compress(S, W);
    if (last)
      break;
  }
  const out = new Uint8Array(outputLen);
  for (let pos = 0; pos < outputLen; pos += 4)
    setBig32(out, pos, S[pos >>> 2]);
  return out;
}
function sha256HashOneShot(input, len, IV, outputLen) {
  const shared = !sha256OneShotBusy;
  const W = shared ? SHA256_W : new Int32Array(16);
  const S = shared ? SHA256_S : new Int32Array(8);
  if (shared)
    sha256OneShotBusy = true;
  try {
    return sha256OneShotCore(input, len, IV, outputLen, W, S);
  } finally {
    for (let i2 = 0; i2 < 16; i2++)
      W[i2] = 0;
    for (let i2 = 0; i2 < 8; i2++)
      S[i2] = 0;
    if (shared)
      sha256OneShotBusy = false;
  }
}
function sha256Wrap(stateful, IV) {
  const outputLen = stateful.outputLen;
  return _wrapShortHash(stateful, 119, (input, len) => sha256HashOneShot(input, len, IV, outputLen));
}
var SHA2_32B = class extends HashMD {
  // Chaining value in one Int32Array(8), updated in place by the shared sha256Compress().
  S;
  constructor(outputLen, IV) {
    super(64, outputLen, 8, false);
    const S = new Int32Array(8);
    S.set(IV);
    this.S = S;
  }
  get() {
    return this.S;
  }
  _cloneInto(to) {
    (to ||= new this.constructor()).S.set(this.S);
    return this._cloneIntoMeta(to);
  }
  process(view, offset) {
    for (let i2 = 0; i2 < 16; i2++, offset += 4)
      SHA256_W[i2] = view.getInt32(offset, false);
    sha256Compress(this.S, SHA256_W);
  }
  roundClean() {
    for (let i2 = 0; i2 < 16; i2++)
      SHA256_W[i2] = 0;
  }
  destroy() {
    this.destroyed = true;
    this.buffer.fill(0);
    for (let i2 = 0; i2 < 8; i2++)
      this.S[i2] = 0;
  }
};
var _SHA256 = class extends SHA2_32B {
  constructor() {
    super(32, SHA256_IV);
  }
};
var sha256 = /* @__PURE__ */ sha256Wrap(
  /* @__PURE__ */ _createHasher(() => new _SHA256(), /* @__PURE__ */ oidNist(1)),
  SHA256_IV
);

// src/core/db.js
var tables = {
  themeIndex: "id",
  assets: "hash",
  coverCache: "avatarKey",
  sessions: "id",
  wordCache: "key",
  folders: "id",
  notes: "id"
};
async function contentHash(blob) {
  const data = await blob.arrayBuffer();
  const subtle = globalThis.crypto?.subtle;
  return bytesToHex(
    subtle ? new Uint8Array(await subtle.digest("SHA-256", data)) : sha256(new Uint8Array(data))
  );
}
async function openDB(scope) {
  if (typeof scope !== "string" || !scope.trim())
    throw new Error("\u7F3A\u5C11 Folio \u8D26\u6237\u6807\u8BC6");
  const connection = await new Promise((resolve, reject) => {
    const request = indexedDB.open("FolioDB:" + scope, 1);
    let blocked = false;
    request.onblocked = () => {
      blocked = true;
      reject(new Error("\u8BF7\u5173\u95ED\u5176\u4ED6\u9152\u9986\u6807\u7B7E\u9875\u540E\u91CD\u8BD5"));
    };
    request.onerror = () => reject(request.error);
    request.onupgradeneeded = () => {
      const db = request.result;
      for (const [name, keyPath] of Object.entries(tables)) {
        const store = db.createObjectStore(name, { keyPath });
        if (name === "assets") store.createIndex("refCount", "refCount");
      }
    };
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => db.close();
      if (blocked) db.close();
      else resolve(db);
    };
  });
  function run(name, mode, operation) {
    return new Promise((resolve, reject) => {
      const tx = connection.transaction(name, mode);
      let result;
      tx.oncomplete = () => resolve(result?.result);
      tx.onabort = () => reject(tx.error || new Error("Folio \u6570\u636E\u4E8B\u52A1\u5DF2\u4E2D\u6B62"));
      const fail = (error) => {
        reject(error);
        tx.abort();
      };
      try {
        result = operation(tx.objectStore(name), fail);
      } catch (error) {
        fail(error);
      }
    });
  }
  function update(name, key, transform) {
    return run(name, "readwrite", (store, fail) => {
      const read = store.get(key);
      const output = {};
      read.onsuccess = () => {
        try {
          const record = transform(read.result);
          if (record === void 0) return;
          if (record[store.keyPath] !== key)
            throw new Error("Folio \u8BB0\u5F55\u4E3B\u952E\u4E0D\u5339\u914D");
          store.put(record);
          output.result = record;
        } catch (error) {
          fail(error);
        }
      };
      return output;
    });
  }
  async function addAsset({ blob, thumbBlob, width, height }) {
    const hash = await contentHash(blob);
    await update(
      "assets",
      hash,
      (previous) => previous ? { ...previous, refCount: previous.refCount + 1 } : {
        hash,
        mime: blob.type,
        blob,
        thumbBlob,
        width,
        height,
        bytes: blob.size,
        refCount: 1
      }
    );
    return hash;
  }
  function releaseAsset(hash) {
    return update("assets", hash, (record) => {
      if (record?.refCount > 0)
        return { ...record, refCount: record.refCount - 1 };
    });
  }
  function cleanOrphans() {
    return run("assets", "readwrite", (store) => {
      const count = { result: 0 };
      const keys = store.index("refCount").getAllKeys(0);
      keys.onsuccess = () => {
        for (const key of keys.result) store.delete(key);
        count.result = keys.result.length;
      };
      return count;
    });
  }
  return {
    get: (name, key) => run(name, "readonly", (store) => store.get(key)),
    all: (name) => run(name, "readonly", (store) => store.getAll()),
    put: (name, record) => run(name, "readwrite", (store) => store.put(record)),
    delete: (name, key) => run(name, "readwrite", (store) => store.delete(key)),
    replaceFolders: (records, removeId) => run("folders", "readwrite", (store) => {
      for (const record of records) store.put(record);
      if (removeId) store.delete(removeId);
    }),
    close: () => connection.close(),
    update,
    addAsset,
    releaseAsset,
    cleanOrphans
  };
}

// src/core/chat-counts.js
var word = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]|(?:(?![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])[\p{L}\p{M}\p{N}])+/gu;
function plainText(input) {
  if (typeof input !== "string") return "";
  return input.replace(
    /[【\[]\s*(?:状态栏?|面板)开始\s*[】\]][\s\S]*?(?:[【\[]\s*(?:状态栏?|面板)结束\s*[】\]]|$)/g,
    " "
  ).replace(
    /(?:\x60{3}|~~~)\s*(?:html?|css|js|javascript|typescript|tsx?|jsx|vue|xml|svg|json)\b[\s\S]*?(?:\x60{3}|~~~|$)/gi,
    " "
  ).replace(
    /<(think|thinking|cot|reasoning|analysis|style|script|iframe|details|status[-_]?bar|status|table|pre|code|svg|head|html|template|updatevariable|variableupdate)\b[^<>]*>[\s\S]*?(?:<\/\1\s*>|$)/gi,
    " "
  ).replace(
    /<(div|section|aside)\b[^<>]*(?:class|id)\s*=\s*["'][^"']*status[-_]?bar[^"']*["'][^<>]*>[\s\S]*?(?:<\/\1\s*>|$)/gi,
    " "
  ).replace(
    /<!--[\s\S]*?(?:-->|$)|<!doctype[^<>]*>|<\/?[a-z][^<>]*>|!\[[^\]]*\]\([^)]*\)|&(?:nbsp|ensp|emsp);/gi,
    " "
  ).replace(/\s+/g, " ").trim();
}
function lastLine(text) {
  const tail = text.slice(-500);
  const dialogue = tail.match(/“[^”]+”|「[^」]+」|『[^』]+』|"[^"]+"/g);
  const sentence = tail.match(/[^。！？!?.]+[。！？!?.]*/g);
  return (dialogue?.at(-1) || sentence?.at(-1) || tail).trim().slice(-150);
}
function timestamp(value, ctx) {
  if (!value) return 0;
  const ms = Number(value) || Date.parse(value) || Number(ctx.timestampToMoment?.(value));
  return ms > 0 && ms <= 864e13 ? ms : 0;
}
function enabled(value) {
  return value === true || value === "true" || value === 1 || value === "1";
}
function hidden(row) {
  return enabled(row.is_system) || enabled(row.hidden) || enabled(row.is_hidden) || enabled(row.isHidden) || enabled(row.extra?.hidden) || enabled(row.extra?.is_hidden) || enabled(row.extra?.isHidden);
}
function tokenNumber(value) {
  if (typeof value === "string" && /^\d+$/.test(value)) value = Number(value);
  return Number.isSafeInteger(value) && value >= 0 ? value : null;
}
function createCounter() {
  const memo = /* @__PURE__ */ new WeakMap();
  return (messages, ctx, excludeGreeting = false, missing = []) => {
    let words2 = 0, quote = "", floors = 0, time2 = 0, tokens2 = 0;
    let first = true;
    for (const row of messages) {
      if (typeof row?.mes !== "string") continue;
      const skip = first && excludeGreeting && !enabled(row.is_user);
      first = false;
      if (skip || hidden(row)) continue;
      const reasoning = typeof row.extra?.reasoning === "string" ? row.extra.reasoning : "";
      const native = tokenNumber(row.extra?.token_count) ?? tokenNumber(row.token_count);
      let entry = memo.get(row);
      if (entry?.mes !== row.mes || entry.reasoning !== reasoning) {
        const text = plainText(row.mes);
        const stale = entry && entry.swipe === row.swipe_id && entry.native === native;
        entry = {
          mes: row.mes,
          reasoning,
          native,
          stale,
          swipe: row.swipe_id,
          words: text.match(word)?.length || 0,
          quote: lastLine(text),
          fallback: null
        };
        memo.set(row, entry);
      }
      if (entry.native !== native) {
        entry.stale = false;
        entry.native = native;
      }
      if (!entry.quote) continue;
      floors++;
      words2 += entry.words;
      quote = entry.quote;
      if (row.send_date) time2 = row.send_date;
      const value = (entry.stale ? null : native) ?? entry.fallback;
      if (value == null) missing.push(entry);
      else tokens2 += value;
    }
    return { words: words2, floors, quote, time: timestamp(time2, ctx), tokens: missing.length ? null : tokens2 };
  };
}
function createTokenizer() {
  let tail = Promise.resolve();
  return async (pending, ctx, valid) => {
    if (!ctx.getTokenCountAsync) return false;
    let batch = 0;
    for (const entry of pending) {
      if (!valid()) return false;
      tail = tail.then(async () => {
        if (entry.fallback != null || !valid()) return;
        let timeout;
        try {
          const value = await Promise.race([
            ctx.getTokenCountAsync(entry.reasoning + entry.mes, 0),
            new Promise((resolve) => {
              timeout = setTimeout(() => resolve(null), 8e3);
            })
          ]);
          entry.fallback = tokenNumber(value);
        } catch {
        } finally {
          clearTimeout(timeout);
        }
      });
      await tail;
      if (entry.fallback == null) return false;
      if (++batch % 8 === 0) await new Promise((resolve) => setTimeout(resolve, 16));
    }
    return valid();
  };
}

// src/core/words.js
var prefix = "shelf:2:";
var revision = (card) => JSON.stringify([card.date_last_chat, card.chat_size]);
var empty = (card) => card.chat_size != null && Number(card.chat_size) === 0 && !card.date_last_chat;
var selected = (ctx) => !ctx.groupId && ctx.characters?.[ctx.characterId]?.avatar;
var partOf = (row, file) => row?.parts?.find((part) => part.file === file);
function totals(row, file, noChats, ctx, date) {
  const current = partOf(row, file);
  const fallback = noChats ? 0 : null;
  const files = [...new Set([file, ...row?.files || []].filter(Boolean))];
  let fileCount = noChats ? Number(!!current) : null;
  if (row?.files) fileCount = current ? files.length : row.files.length;
  const countedFiles = row?.parts?.length || 0;
  const complete = countedFiles === fileCount;
  const total = (field) => complete ? (row?.parts || []).reduce(
    (sum, part) => sum == null || part[field] == null ? null : sum + part[field],
    0
  ) : null;
  return {
    files,
    fileCount,
    countedFiles,
    words: current?.words ?? fallback,
    floors: current?.floors ?? fallback,
    tokens: current ? current.tokens : fallback,
    allWords: total("words"),
    allFloors: total("floors"),
    allTokens: total("tokens"),
    time: Math.max(timestamp(date, ctx), current?.time || 0),
    quote: current?.quote || ""
  };
}
function createWordCache({
  context: context2,
  db,
  read,
  changed,
  notify: notify2,
  isVisible,
  excludeGreeting = () => false
}) {
  const rows = /* @__PURE__ */ new Map();
  const listing = /* @__PURE__ */ new Map();
  const queue = /* @__PURE__ */ new Set();
  const retryTokens = /* @__PURE__ */ new Set();
  const tokenize = createTokenizer();
  let indexingTokens = false, failedTokens = /* @__PURE__ */ new WeakSet();
  let counter = createCounter();
  let stopped = false, ready = false, busy = false, warned = false;
  let timer, idle, repaint, liveTimer, liveJob, mode, tokenizer;
  function storageWarning() {
    if (warned || stopped) return;
    warned = true;
    notify2?.("\u5B57\u6570\u7F13\u5B58\u4E0D\u53EF\u7528\uFF0C\u672C\u6B21\u4EC5\u5728\u5185\u5B58\u4E2D\u66F4\u65B0\u3002");
  }
  function save(id, update, immediate = false) {
    if (stopped) return;
    const row = { ...rows.get(id), key: prefix + id, mode, ...update };
    rows.set(id, row);
    if (db) db.put("wordCache", row).catch(storageWarning);
    if (immediate) changed();
    else if (!repaint)
      repaint = setTimeout(() => {
        repaint = void 0;
        changed();
      }, 600);
  }
  function savePart(card, part, live2) {
    const id = card.avatar;
    const previous = rows.get(id);
    const stamp = revision(card);
    const before = partOf(previous, part.file);
    if (before && previous.stamp === stamp && Object.keys(part).every((key) => before[key] === part[key]))
      return before;
    const parts = (previous?.parts || []).filter((entry) => entry.file !== part.file).map((entry) => entry.quote && entry.file !== card.chat ? { ...entry, quote: "" } : entry);
    parts.push(part);
    save(id, { parts, stamp }, live2);
    return part;
  }
  function available() {
    return !stopped && isVisible() && !context2().isGenerating?.();
  }
  function measure(card, file, messages, ctx, live2) {
    const id = card.avatar;
    const pending = [];
    const exclude = excludeGreeting();
    const stats2 = counter(messages, ctx, exclude, pending);
    if (card.chat !== file) stats2.quote = "";
    const part = savePart(card, { file, ...stats2 }, live2);
    if (!pending.length || !ctx.getTokenCountAsync) return;
    const job = {};
    if (live2) liveJob = job;
    const valid = () => !stopped && isVisible() && !ctx.isGenerating?.() && partOf(rows.get(id), file) === part && (!live2 || liveJob === job);
    async function fillTokens() {
      if (!await tokenize(pending, ctx, valid) || !valid()) {
        if (valid()) failedTokens.add(part);
        return;
      }
      const now = context2();
      const active2 = selected(now) === id && now.characters[now.characterId]?.chat === file;
      if (live2 !== active2) return;
      const { tokens: tokens2 } = counter(messages, ctx, exclude);
      if (tokens2 != null) savePart(card, { ...part, tokens: tokens2 }, live2);
    }
    if (live2) liveTimer = setTimeout(fillTokens, 60);
    else if (indexingTokens) retryTokens.add(id);
    else {
      indexingTokens = true;
      void fillTokens().finally(() => {
        indexingTokens = false;
        if (pendingTokens(card)) retryTokens.add(id);
        schedule();
      });
    }
  }
  function live() {
    clearTimeout(liveTimer);
    liveJob = null;
    const ctx = context2();
    const card = ctx.characters?.[ctx.characterId];
    if (stopped || ctx.groupId || !card?.avatar || !card.chat || !Array.isArray(ctx.chat)) return;
    measure(card, card.chat, ctx.chat, ctx, true);
  }
  function summary2(card, ctx) {
    return totals(rows.get(card.avatar), card.chat, empty(card), ctx, card.date_last_chat);
  }
  async function list(card) {
    const id = card.avatar;
    const data = await read("/api/characters/chats", { avatar_url: id, simple: true });
    if (!data || typeof data !== "object" || data.error) {
      if (empty(card)) return [];
      throw new Error("\u672A\u80FD\u8BFB\u53D6\u5B58\u6863\u5217\u8868\uFF0C\u8BF7\u91CD\u8BD5\u3002");
    }
    const files2 = [
      ...new Set(
        Object.values(data).map((entry) => entry?.file_id || entry?.file_name?.replace(/\.jsonl$/i, "")).filter((file) => typeof file === "string" && file)
      )
    ];
    const previous = rows.get(id);
    if (previous?.files?.length !== files2.length || files2.some((file, i2) => previous.files[i2] !== file)) {
      const parts = (previous?.parts || []).filter(
        (part) => files2.includes(part.file) || part.file === card.chat && selected(context2()) === id
      );
      save(id, { files: files2, parts, stamp: revision(card) });
      if (pendingFile(card)) queue.add(id);
      schedule();
    }
    return files2;
  }
  function files(card) {
    const id = card.avatar;
    if (!listing.has(id))
      listing.set(
        id,
        list(card).finally(() => listing.delete(id))
      );
    return listing.get(id);
  }
  function pendingFile(card) {
    const row = rows.get(card.avatar);
    if (!row?.files) return;
    const indexed = new Set(row.parts?.map((part) => part.file));
    if (row.files.includes(card.chat) && !indexed.has(card.chat) && selected(context2()) !== card.avatar)
      return card.chat;
    return row.files.find((name) => name !== card.chat && !indexed.has(name));
  }
  function pendingTokens(card) {
    const ctx = context2();
    if (!ctx.getTokenCountAsync) return;
    const row = rows.get(card.avatar);
    const current = selected(ctx) === card.avatar ? card.chat : null;
    return row?.parts?.find(
      (part) => part.file !== current && part.tokens == null && row.files?.includes(part.file) && !failedTokens.has(part)
    )?.file;
  }
  async function fill(card, tokensOnly) {
    const id = card.avatar;
    const stamp = revision(card);
    if (!rows.get(id)?.files) await files(card);
    const file = tokensOnly ? pendingTokens(card) : pendingFile(card);
    if (stopped || !file || revision(card) !== stamp) return;
    const item = rows.get(id);
    const messages = await read("/api/chats/get", {
      ch_name: card.name,
      file_name: file,
      avatar_url: id
    });
    if (stopped || !Array.isArray(messages)) return;
    if (rows.get(id) !== item || revision(card) !== stamp) {
      queue.add(id);
      return;
    }
    measure(card, file, messages, context2(), false);
    if (pendingFile(card)) queue.add(id);
  }
  function schedule(delay = 150) {
    if (stopped || !ready || busy || !queue.size && (indexingTokens || !retryTokens.size)) return;
    busy = true;
    timer = setTimeout(() => {
      if (globalThis.requestIdleCallback) {
        idle = globalThis.requestIdleCallback(step, { timeout: 2e3 });
      } else void step();
    }, delay);
  }
  async function step() {
    if (stopped) return;
    if (!available()) {
      busy = false;
      schedule(2e3);
      return;
    }
    const jobs = queue.size ? queue : retryTokens;
    const id = jobs.values().next().value;
    jobs.delete(id);
    try {
      const card = context2().characters?.find((entry) => entry?.avatar === id);
      if (card && !empty(card)) await fill(card, jobs === retryTokens);
    } catch {
    } finally {
      busy = false;
      schedule();
    }
  }
  function enqueue(cards) {
    const current = selected(context2());
    for (const card of cards) {
      const id = card?.avatar;
      if (!id) continue;
      const row = rows.get(id);
      if (row && current !== id && row.stamp !== revision(card)) rows.delete(id);
      if (!empty(card) && (!rows.get(id)?.files || pendingFile(card))) queue.add(id);
      if (row?.parts?.some((part) => part.tokens == null) && pendingTokens(card)) retryTokens.add(id);
    }
    schedule();
  }
  function refresh() {
    if (!ready || stopped) return;
    const ctx = context2();
    let tokenizerModel;
    try {
      tokenizerModel = ctx.getTokenizerModel?.();
    } catch {
    }
    const model = JSON.stringify([ctx.mainApi, ctx.powerUserSettings?.tokenizer, tokenizerModel]);
    const next = JSON.stringify([excludeGreeting(), model]);
    failedTokens = /* @__PURE__ */ new WeakSet();
    if (tokenizer !== model) {
      counter = createCounter();
      tokenizer = model;
    }
    if (next !== mode) {
      mode = next;
      for (const [id, row] of rows) {
        if (row.mode !== mode) rows.set(id, { ...row, mode, parts: [] });
      }
    }
    live();
    changed();
    enqueue(
      [...ctx.characters || []].filter(Boolean).sort((a, b) => Number(b.date_last_chat) - Number(a.date_last_chat))
    );
  }
  async function start() {
    try {
      for (const row of await db?.all("wordCache") || []) {
        if (!row.key?.startsWith(prefix)) continue;
        const id = row.key.slice(prefix.length);
        rows.set(id, { ...row, ...rows.get(id) });
      }
    } catch {
      storageWarning();
    }
    if (stopped) return;
    for (const card of context2().characters || []) {
      const row = rows.get(card?.avatar);
      if (row && row.stamp !== revision(card)) rows.delete(card.avatar);
    }
    ready = true;
    refresh();
  }
  function destroy() {
    stopped = true;
    clearTimeout(timer);
    clearTimeout(repaint);
    clearTimeout(liveTimer);
    globalThis.cancelIdleCallback?.(idle);
    queue.clear();
    retryTokens.clear();
    rows.clear();
  }
  return { start, refresh, live, summary: summary2, files, enqueue, destroy };
}

// src/core/st-bridge.js
function active(ctx) {
  if (!ctx.groupId) return ctx.characters?.[ctx.characterId];
}
function favoriteFlag(card) {
  const flag = card.fav ?? card.data?.extensions?.fav;
  return flag === true || flag === "true" || flag === 1 || flag === "1";
}
function strings(value) {
  if (Array.isArray(value)) return value.filter((v) => typeof v === "string");
  return typeof value === "string" ? value.split(",") : [];
}
function metadata(card, tagNames, tagMap, descriptions) {
  const id = card.avatar;
  const data = card.data || {};
  const local = strings(tagMap?.[id]).map((key) => tagNames.get(key)).filter(Boolean);
  const tags = [...strings(card.tags), ...strings(data.tags), ...local];
  const raw = card.description || data.description || data.creator_notes || "";
  let description = descriptions.get(card);
  if (description?.raw !== raw) {
    description = { raw, text: plainText(raw.slice?.(0, 4096)).slice(0, 280) };
    descriptions.set(card, description);
  }
  return {
    id,
    name: String(card.name || data.name || id),
    file: String(card.chat || ""),
    author: String(data.creator || card.creator || ""),
    desc: description.text,
    cover: id === "none" ? "" : "/characters/" + encodeURIComponent(id),
    tags: [...new Set(tags.map((tag) => tag.trim()).filter(Boolean))]
  };
}
function createBridge({
  context: context2,
  db,
  notify: notify2,
  onChange,
  clickFavorite: clickFavorite2,
  refreshFavorites: refreshFavorites2,
  rememberCharacter: rememberCharacter2,
  isVisible = () => true,
  excludeGreeting = () => false
}) {
  const listeners = [];
  const controller2 = new AbortController();
  const saving = /* @__PURE__ */ new Map();
  const descriptions = /* @__PURE__ */ new WeakMap();
  let started = false, stopped = false, opening = false, timer;
  let formSave, preview;
  const changed = () => {
    if (!stopped && !timer)
      timer = setTimeout(() => {
        timer = void 0;
        onChange?.();
      }, 80);
  };
  function locate(id, ctx = context2()) {
    const index = ctx.characters?.findIndex((card) => card?.avatar === id) ?? -1;
    if (!id || index < 0 || stopped)
      throw new Error("\u89D2\u8272\u5DF2\u53D8\u66F4\uFF0C\u8BF7\u5237\u65B0\u4E66\u67B6\u3002");
    return { card: ctx.characters[index], index };
  }
  async function request(url, body, readOnly) {
    const ctx = context2();
    if (!ctx.getRequestHeaders) throw new Error("\u5F53\u524D\u9152\u9986\u672A\u63D0\u4F9B\u8BF7\u6C42\u63A5\u53E3\u3002");
    const headers = new Headers(ctx.getRequestHeaders());
    if (readOnly) headers.set("X-Folio-Read-Only", "1");
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: readOnly ? controller2.signal : void 0
    });
    if (!response.ok)
      throw new Error(
        readOnly ? "\u65E0\u6CD5\u8BFB\u53D6\u5B58\u6863\uFF0C\u8BF7\u91CD\u8BD5\u3002" : "\u6536\u85CF\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002"
      );
    if (readOnly) return response.json();
  }
  const cache = createWordCache({
    context: context2,
    db,
    changed,
    notify: notify2,
    isVisible,
    excludeGreeting,
    read: (url, body) => request(url, body, true)
  });
  function books() {
    const ctx = context2();
    const tagNames = new Map(
      (ctx.tags || []).map((tag) => [String(tag.id), tag.name])
    );
    return (ctx.characters || []).filter((card) => typeof card?.avatar === "string" && card.avatar).map((card) => {
      const info = metadata(card, tagNames, ctx.tagMap, descriptions);
      const fav = preview?.id === info.id ? preview.wanted : saving.get(info.id) ?? favoriteFlag(card);
      return { ...info, ...cache.summary(card, ctx), fav };
    });
  }
  async function files(id) {
    const { card } = locate(id);
    const result = await cache.files(card);
    return [...new Set([card.chat, ...result].filter(Boolean))];
  }
  function checkSelected(id, file) {
    const card = active(context2());
    if (stopped || card?.avatar !== id || file && card.chat !== file) {
      throw new Error("\u9152\u9986\u672A\u5B8C\u6210\u5207\u6362\uFF0C\u8BF7\u7B49\u5F85\u4FDD\u5B58\u7ED3\u675F\u540E\u91CD\u8BD5\u3002");
    }
    return card;
  }
  async function open(id, file) {
    if (opening) throw new Error("\u6B63\u5728\u5207\u6362\u89D2\u8272\uFF0C\u8BF7\u7A0D\u5019\u3002");
    opening = true;
    try {
      if (formSave) await formSave.done;
      const { card } = locate(id);
      if (file && card.chat !== file && !(await cache.files(card)).includes(file)) {
        throw new Error("\u627E\u4E0D\u5230\u8BE5\u5B58\u6863\uFF0C\u8BF7\u5237\u65B0\u5217\u8868\u3002");
      }
      const ctx = context2();
      const { index } = locate(id, ctx);
      if (active(ctx)?.avatar !== id || file && active(ctx)?.chat !== file) {
        if (ctx.isGenerating?.()) throw new Error("\u8BF7\u7B49\u5F85\u751F\u6210\u7ED3\u675F\u540E\u518D\u5207\u6362\u3002");
        if (active(ctx)?.avatar !== id) {
          if (!ctx.selectCharacterById)
            throw new Error("\u5F53\u524D\u9152\u9986\u4E0D\u652F\u6301\u5207\u6362\u89D2\u8272\u3002");
          await ctx.selectCharacterById(index, { switchMenu: false });
        }
        if (checkSelected(id).chat !== file && file) {
          const next = context2();
          if (!next.openCharacterChat)
            throw new Error("\u5F53\u524D\u9152\u9986\u4E0D\u652F\u6301\u5207\u6362\u5B58\u6863\u3002");
          await next.openCharacterChat(file);
        }
      }
      checkSelected(id, file);
      cache.live();
      await rememberCharacter2?.(context2().characterId);
    } finally {
      opening = false;
    }
  }
  function waitForEdit(id, wanted) {
    let finish;
    const done = new Promise((resolve) => {
      finish = resolve;
    });
    const timeout = setTimeout(() => settle(false), 6e3);
    function settle(ok) {
      clearTimeout(timeout);
      formSave = null;
      finish(ok);
    }
    formSave = { id, wanted, done, settle };
    return done;
  }
  function nativeFavorite(wanted) {
    const id = active(context2())?.avatar;
    if (!id || stopped) return;
    clearTimeout(preview?.timeout);
    preview = {
      id,
      wanted,
      timeout: setTimeout(() => {
        preview = null;
        changed();
      }, 6e3)
    };
    changed();
  }
  function edited(event) {
    const card = event?.detail?.character || active(context2());
    if (!card?.avatar) return;
    if (preview?.id === card.avatar) {
      clearTimeout(preview.timeout);
      preview = null;
    }
    if (formSave?.id === card.avatar)
      formSave.settle(favoriteFlag(card) === formSave.wanted);
    changed();
  }
  async function favorite(id, wanted) {
    const ctx = context2();
    const { card } = locate(id, ctx);
    if (saving.has(id)) throw new Error("\u6536\u85CF\u6B63\u5728\u4FDD\u5B58\uFF0C\u8BF7\u7A0D\u5019\u3002");
    if ((preview?.id === id ? preview.wanted : favoriteFlag(card)) === wanted)
      return;
    saving.set(id, wanted);
    changed();
    try {
      const handled = active(ctx)?.avatar === id && clickFavorite2?.(wanted);
      if (handled) {
        if (started && ctx.eventSource?.on && (ctx.eventTypes || ctx.event_types)?.CHARACTER_EDITED) {
          if (!await waitForEdit(id, wanted))
            throw new Error("\u672A\u786E\u8BA4\u6536\u85CF\u72B6\u6001\uFF0C\u8BF7\u68C0\u67E5\u9152\u9986\u539F\u751F\u661F\u6807\u3002");
        }
      } else {
        await request(
          "/api/characters/merge-attributes",
          {
            avatar: id,
            fav: wanted,
            data: { extensions: { fav: wanted } }
          },
          false
        );
      }
      const current = locate(id).card;
      current.fav = wanted;
      if (current.data) (current.data.extensions ??= {}).fav = wanted;
      await refreshFavorites2?.();
    } finally {
      saving.delete(id);
      changed();
    }
  }
  async function start() {
    if (started || stopped) return;
    started = true;
    const ctx = context2();
    const bus = ctx.eventSource;
    const types = ctx.eventTypes || ctx.event_types || {};
    function on(names2, fn) {
      for (const key of new Set(
        names2.map((name) => types[name]).filter(Boolean)
      )) {
        if (!bus?.on) return;
        bus.on(key, fn);
        listeners.push(
          () => (bus.removeListener || bus.off)?.call(bus, key, fn)
        );
      }
    }
    on(["CHARACTER_EDITED"], edited);
    on(["CHATCOMPLETION_MODEL_CHANGED"], cache.refresh);
    on(
      [
        "CHARACTER_DELETED",
        "CHARACTER_RENAMED",
        "CHARACTER_DUPLICATED",
        "CHARACTER_PAGE_LOADED"
      ],
      () => {
        cache.enqueue(context2().characters || []);
        changed();
      }
    );
    on(
      [
        "CHAT_CHANGED",
        "CHAT_LOADED",
        "MESSAGE_RECEIVED",
        "MESSAGE_SENT",
        "MESSAGE_EDITED",
        "MESSAGE_UPDATED",
        "MESSAGE_REASONING_EDITED",
        "MESSAGE_REASONING_DELETED",
        "MESSAGE_DELETED",
        "MESSAGE_SWIPED",
        "MESSAGE_SWIPE_DELETED",
        "GENERATION_ENDED"
      ],
      () => {
        cache.live();
        changed();
      }
    );
    on(["CHAT_CREATED", "CHAT_RENAMED", "CHAT_DELETED"], (event) => {
      const ctx2 = context2();
      const card = event?.avatarId ? ctx2.characters.find((c) => c.avatar === event.avatarId) : active(ctx2);
      if (card) cache.files(card).catch(() => {
      });
    });
    await cache.start();
  }
  function destroy() {
    stopped = true;
    clearTimeout(timer);
    clearTimeout(preview?.timeout);
    for (const off of listeners.splice(0)) off();
    formSave?.settle(false);
    controller2.abort();
    cache.destroy();
  }
  return {
    books,
    open,
    favorite,
    nativeFavorite,
    files,
    start,
    destroy,
    refreshCounts: cache.refresh
  };
}

// src/core/store.js
function createStore(invalidate) {
  let frame = 0, closed = false;
  const state = {
    page: 0,
    slide: 0,
    quick: false,
    active: true,
    opening: false,
    reading: false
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
    }
  };
}
function settingsFor(ctx) {
  const bag = ctx.extensionSettings ?? ctx.extension_settings;
  if (!bag) throw Error("\u5F53\u524D\u9152\u9986\u6CA1\u6709\u63D0\u4F9B\u6269\u5C55\u8BBE\u7F6E\u63A5\u53E3");
  const settings2 = bag.st_folio ??= {};
  if (!settings2.scope)
    settings2.scope = Array.from(
      crypto.getRandomValues(new Uint32Array(4))
    ).join("-");
  settings2.enabled ??= true;
  settings2.pins ??= [];
  settings2.themeId ??= "paper";
  const save = () => {
    if (new TextEncoder().encode(JSON.stringify(settings2)).byteLength >= 20 * 1024)
      throw Error("Folio \u8BBE\u7F6E\u5DF2\u8FBE 20 KB\uFF0C\u8BF7\u51CF\u5C11\u56FA\u5B9A\u5165\u53E3");
    ctx.saveSettingsDebounced?.();
  };
  return { settings: settings2, save };
}

// node_modules/fflate/esm/browser.js
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i2 = 0; i2 < 31; ++i2) {
    b[i2] = start += 1 << eb[i2 - 1];
  }
  var r = new i32(b[30]);
  for (var i2 = 1; i2 < 30; ++i2) {
    for (var j = b[i2]; j < b[i2 + 1]; ++j) {
      r[j] = j - b[i2] << 5 | i2;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = (function(cd, mb, r) {
  var s = cd.length;
  var i2 = 0;
  var l = new u16(mb);
  for (; i2 < s; ++i2) {
    if (cd[i2])
      ++l[cd[i2] - 1];
  }
  var le = new u16(mb);
  for (i2 = 1; i2 < mb; ++i2) {
    le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        var sv = i2 << 4 | cd[i2];
        var r_1 = mb - cd[i2];
        var v = le[cd[i2] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
      }
    }
  }
  return co;
});
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max = function(a) {
  var m = a[0];
  for (var i2 = 1; i2 < a.length; ++i2) {
    if (a[i2] > m)
      m = a[i2];
  }
  return m;
};
var bits = function(d, p, m) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u8(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
  // determined by unknown compression method
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var inflt = function(dat, st, buf, dict) {
  var sl = dat.length, dl = dict ? dict.length : 0;
  if (!sl || st.f && !st.l)
    return buf || new u8(0);
  var noBuf = !buf;
  var resize = noBuf || st.i != 2;
  var noSt = st.i;
  if (noBuf)
    buf = new u8(sl * 3);
  var cbuf = function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u8(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  var tbts = sl * 8;
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
        if (t > sl) {
          if (noSt)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l);
        buf.set(dat.subarray(s, t), bt);
        st.b = bt += l, st.p = pos = t * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u8(tl);
        var clt = new u8(19);
        for (var i2 = 0; i2 < hcLen; ++i2) {
          clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i2 = 0; i2 < tl; ) {
          var r = clm[bits(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) {
            ldt[i2++] = s;
          } else {
            var c = 0, n = 0;
            if (s == 16)
              n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
            else if (s == 17)
              n = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n = 11 + bits(dat, pos, 127), pos += 7;
            while (n--)
              ldt[i2++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max(lt);
        dbt = max(dt);
        lm = hMap(lt, lbt, 1);
        dm = hMap(dt, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (noSt)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (noSt)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i2 = sym - 257, b = fleb[i2];
          add = bits(dat, pos, (1 << b) - 1) + fl[i2];
          pos += b;
        }
        var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
        if (!d)
          err(3);
        pos += d & 15;
        var dt = fd[dsym];
        if (dsym > 3) {
          var b = fdeb[dsym];
          dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (noSt)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt) {
          var shift = dl - dt, dend = Math.min(dt, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final);
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var et = /* @__PURE__ */ new u8(0);
var gzs = function(d) {
  if (d[0] != 31 || d[1] != 139 || d[2] != 8)
    err(6, "invalid gzip data");
  var flg = d[3];
  var st = 10;
  if (flg & 4)
    st += (d[10] | d[11] << 8) + 2;
  for (var zs = (flg >> 3 & 1) + (flg >> 4 & 1); zs > 0; zs -= !d[st++])
    ;
  return st + (flg & 2);
};
var gzl = function(d) {
  var l = d.length;
  return (d[l - 4] | d[l - 3] << 8 | d[l - 2] << 16 | d[l - 1] << 24) >>> 0;
};
function gunzipSync(data, opts) {
  var st = gzs(data);
  if (st + 8 > data.length)
    err(6, "invalid gzip data");
  return inflt(data.subarray(st, -8), { i: 2 }, opts && opts.out || new u8(gzl(data)), opts && opts.dictionary);
}
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}

// src/core/chat-guard.js
function chatKey(avatar, file) {
  if (typeof avatar !== "string" || !avatar || !file) return null;
  return JSON.stringify([avatar, String(file)]);
}
function groupKey(id) {
  return id ? JSON.stringify([null, String(id)]) : null;
}
function cardTarget(avatar, ctx) {
  const current = ctx?.characters?.[ctx.characterId];
  if (current?.avatar === avatar && !ctx.groupId) {
    return chatKey(avatar, ctx.chatId || current.chat);
  }
  const card = ctx?.characters?.find?.((item) => item?.avatar === avatar);
  return chatKey(avatar, card?.chat);
}
function readSucceeded(kind, data) {
  if (!data || typeof data !== "object" || data.error) return false;
  if (kind === "card") {
    return typeof data.name === "string" || typeof data.avatar === "string";
  }
  return Array.isArray(data) || kind === "chat" && Object.keys(data).length === 0;
}
function emptyOrGreeting(chat) {
  if (!Array.isArray(chat)) return false;
  const first = chat[0];
  const hasHeader = first && typeof first === "object" && !("mes" in first) && ("chat_metadata" in first || "user_name" in first || "character_name" in first);
  const offset = hasHeader ? 1 : 0;
  if (chat.length === offset) return true;
  const only = chat[offset];
  return chat.length === offset + 1 && !only?.is_user;
}
function createChatGuard() {
  const chats = /* @__PURE__ */ new Map();
  const cards = /* @__PURE__ */ new Map();
  let serial = 0;
  function begin(kind, body, context2) {
    const avatar = body?.avatar_url;
    const card = kind === "card";
    const key = card ? avatar : kind === "group" ? groupKey(body?.id) : chatKey(avatar, body?.file_name);
    if (!key) return () => {
    };
    const reads = card ? cards : chats;
    const previous = reads.get(key);
    const record = {
      serial: ++serial,
      target: card ? cardTarget(avatar, context2) : key,
      failed: previous?.failed ?? false
    };
    reads.set(key, record);
    return (success) => {
      if (reads.get(key) !== record) return;
      if (!success) {
        record.failed = true;
        return;
      }
      reads.delete(key);
      if (kind !== "chat") return;
      const pendingCard = cards.get(avatar);
      if (pendingCard && pendingCard.serial < record.serial && (!pendingCard.target || pendingCard.target === key)) {
        cards.delete(avatar);
      }
    };
  }
  function blocked(kind, body) {
    if (!emptyOrGreeting(body?.chat)) return false;
    if (kind === "group") return Boolean(chats.get(groupKey(body.id))?.failed);
    const key = chatKey(body.avatar_url, body.file_name);
    if (!key) return false;
    const card = cards.get(body.avatar_url);
    return Boolean(
      chats.get(key)?.failed || card?.failed && (!card.target || card.target === key)
    );
  }
  return { begin, blocked, tracking: () => Boolean(chats.size || cards.size) };
}

// src/core/mobile-keyboard-guard.js
var focusWindows = { open: 550, send: 400 };
function mobileInput({ mobile, narrow, touch }) {
  return Boolean(mobile || narrow && touch);
}
function createKeyboardGuard() {
  let until = 0;
  return {
    arm(reason, now) {
      until = Math.max(until, now + focusWindows[reason]);
    },
    allowInput() {
      until = 0;
    },
    suppress(now) {
      return now < until;
    }
  };
}

// src/adapters/guards.js
var routes = /* @__PURE__ */ new Map([
  ["/api/characters/get", { kind: "card" }],
  ["/api/chats/get", { kind: "chat" }],
  ["/api/chats/group/get", { kind: "group" }],
  ["/api/chats/save", { kind: "chat", save: true }],
  ["/api/chats/group/save", { kind: "group", save: true }]
]);
function matchRoute(input, init, location2) {
  if (String(init?.method ?? input?.method).toUpperCase() !== "POST") return;
  try {
    const url = new URL(input?.url ?? input, location2.href);
    if (url.origin === location2.origin)
      return routes.get(url.pathname.replace(/\/$/, ""));
  } catch {
  }
}
async function readBody(input, init) {
  const body = init?.body;
  if (typeof body === "string") return JSON.parse(body);
  const headers = new Headers(init?.headers ?? input?.headers);
  let stream;
  if (body == null) stream = input.clone().body;
  else if (body instanceof Blob || ArrayBuffer.isView(body) || body instanceof ArrayBuffer) {
    stream = new Response(body).body;
  } else return;
  if (headers.get("Content-Encoding")?.toLowerCase() === "gzip") {
    if (typeof DecompressionStream !== "function") {
      const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
      return JSON.parse(new TextDecoder().decode(gunzipSync(bytes)));
    }
    stream = stream.pipeThrough(new DecompressionStream("gzip"));
  }
  return new Response(stream).json();
}
function installChatGuard(win, context2, notify2) {
  const guard = createChatGuard();
  const original = win.fetch;
  let active2 = true;
  let opening;
  function registerRead(kind, payload) {
    const entry = Promise.all([opening, payload]).then(([, body]) => {
      if (!active2 || !body) return;
      return guard.begin(kind, body, kind === "card" ? context2() : null);
    });
    opening = entry.catch(() => {
    });
    return opening;
  }
  async function guardedFetch(input, init) {
    const send = () => original.apply(this, arguments);
    if (!active2) return send();
    const route = matchRoute(input, init, win.location);
    if (!route || route.save && !guard.tracking()) return send();
    if (!route.save && new Headers(init?.headers ?? input?.headers).get("X-Folio-Read-Only") === "1") {
      return send();
    }
    const payload = readBody(input, init).catch(() => null);
    const { kind, save } = route;
    if (save) {
      const body = await payload;
      if (!active2 || !guard.blocked(kind, body)) return send();
      const message = "\u804A\u5929\u8BB0\u5F55\u8BFB\u53D6\u5931\u8D25\uFF0C\u5DF2\u963B\u6B62\u7A7A\u5B58\u6863\u8986\u76D6\u3002\u8BF7\u5237\u65B0\u9875\u9762\u540E\u91CD\u65B0\u6253\u5F00\u5BF9\u8BDD\u3002";
      notify2(message);
      return new Response(JSON.stringify({ error: "fl_chat_guard", message }), {
        status: 409,
        headers: { "Content-Type": "application/json" }
      });
    }
    const finish = await registerRead(kind, payload);
    if (!active2 || !finish) return send();
    let success = false;
    try {
      const response = await send();
      if (active2 && response.ok) {
        try {
          success = readSucceeded(kind, await response.clone().json());
        } catch {
        }
      }
      return response;
    } finally {
      finish(success);
    }
  }
  if (typeof original === "function") win.fetch = guardedFetch;
  return () => {
    active2 = false;
    if (win.fetch === guardedFetch) win.fetch = original;
  };
}
var sendButtons = "#send_but, #option_regenerate, #option_continue, #mes_continue, #mes_impersonate";
function installKeyboardGuard(win, ctx) {
  const guard = createKeyboardGuard();
  const doc = win.document;
  const now = () => win.performance.now();
  const isMobile = () => mobileInput({
    mobile: typeof ctx?.isMobile === "function" ? ctx.isMobile() : ctx?.isMobile,
    narrow: win.innerWidth < 1024,
    touch: win.navigator.maxTouchPoints > 0 || win.matchMedia?.("(pointer: coarse)").matches
  });
  function onOpen() {
    if (isMobile()) guard.arm("open", now());
  }
  function onAction(event) {
    if (event.target?.id === "send_textarea") {
      if (event.isTrusted) guard.allowInput();
    } else if (event.type === "click" && event.target?.closest?.(sendButtons) && isMobile()) {
      guard.arm("send", now());
    }
  }
  function onTab(event) {
    if (event.isTrusted && event.key === "Tab") guard.allowInput();
  }
  function onFocus(event) {
    if (event.target?.id === "send_textarea" && guard.suppress(now()) && isMobile()) {
      event.target.blur();
    }
  }
  const listeners = [
    ["pointerdown", onAction],
    ["touchstart", onAction],
    ["mousedown", onAction],
    ["click", onAction],
    ["keydown", onTab],
    ["focus", onFocus]
  ];
  for (const [name, callback] of listeners) {
    doc.addEventListener(name, callback, { capture: true, passive: true });
  }
  const bus = ctx?.eventSource;
  const types = ctx?.eventTypes ?? ctx?.event_types;
  const events = new Set(
    [types?.CHAT_CHANGED, types?.CHAT_LOADED].filter(Boolean)
  );
  const off = bus?.removeListener ?? bus?.off;
  if (off) for (const name of events) bus.on?.(name, onOpen);
  return () => {
    for (const [name, callback] of listeners)
      doc.removeEventListener(name, callback, true);
    for (const name of events) off?.call(bus, name, onOpen);
  };
}
function installGuards({ context: context2, notify: notify2 }) {
  const stopKeyboard = installKeyboardGuard(window, context2());
  const stopChat = installChatGuard(window, context2, notify2);
  return () => {
    stopChat();
    stopKeyboard();
  };
}

// src/core/cache.js
function lru(limit, dispose) {
  const values = /* @__PURE__ */ new Map();
  function remove(key) {
    if (!values.has(key)) return;
    const value = values.get(key);
    values.delete(key);
    dispose(value);
  }
  return {
    get(key) {
      if (!values.has(key)) return;
      const value = values.get(key);
      values.delete(key);
      values.set(key, value);
      return value;
    },
    set(key, value) {
      remove(key);
      values.set(key, value);
      if (values.size > limit) remove(values.keys().next().value);
    },
    remove,
    clear() {
      for (const key of values.keys()) remove(key);
    }
  };
}
function workQueue(limit) {
  let active2 = 0;
  const waiting = [];
  function pump() {
    while (active2 < limit && waiting.length) {
      const { job, resolve, reject } = waiting.shift();
      active2++;
      Promise.resolve().then(job).then(resolve, reject).finally(() => {
        active2--;
        pump();
      });
    }
  }
  return (job) => new Promise((resolve, reject) => {
    waiting.push({ job, resolve, reject });
    pump();
  });
}
function fit(width, height, maxEdge) {
  if (!(width > 0 && height > 0)) throw new Error("\u56FE\u7247\u5C3A\u5BF8\u65E0\u6548");
  const scale = Math.min(1, maxEdge / Math.max(width, height));
  const scaled = (n) => Math.max(1, Math.round(n * scale));
  return { width: scaled(width), height: scaled(height) };
}
function backdropLimit({ userAgent, platform, maxTouchPoints }) {
  return /iPhone|iPad|iPod/.test(userAgent) || platform === "MacIntel" && maxTouchPoints > 1 ? 1440 : 2160;
}

// src/adapters/covers.js
async function decode(blob) {
  if (globalThis.createImageBitmap) return createImageBitmap(blob);
  const image = new Image();
  const url = URL.createObjectURL(blob);
  try {
    image.src = url;
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}
async function encode(image, edge, quality) {
  const canvas = document.createElement("canvas");
  Object.assign(canvas, fit(image.width, image.height, edge));
  try {
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise(
      (resolve) => canvas.toBlob(resolve, "image/webp", quality)
    );
    if (!blob) throw new Error("\u56FE\u7247\u538B\u7F29\u5931\u8D25");
    return blob;
  } finally {
    canvas.width = canvas.height = 0;
  }
}
async function thumbnail(image) {
  let blob = await encode(image, 240, 0.8);
  for (const quality of [0.6, 0.4]) {
    if (blob.size <= 10240) break;
    blob = await encode(image, 240, quality);
  }
  return blob;
}
function createCovers({
  db,
  notify: notify2,
  saveData = () => navigator.connection?.saveData
}) {
  const schedule = workQueue(2);
  const pending = /* @__PURE__ */ new Map();
  const controller2 = new AbortController();
  const { signal } = controller2;
  const urls = lru(32, (item) => {
    URL.revokeObjectURL(item.thumb);
    if (item.large) URL.revokeObjectURL(item.large);
  });
  let warned = false;
  function storageWarning() {
    if (warned || signal.aborted) return;
    warned = true;
    notify2?.("\u5C01\u9762\u7F13\u5B58\u4E0D\u53EF\u7528\uFF0C\u672C\u6B21\u4EC5\u5728\u5185\u5B58\u4E2D\u663E\u793A");
  }
  function add(file, kind = "original") {
    return schedule(async () => {
      if (!db) throw new Error("\u672C\u5730\u5B58\u50A8\u4E0D\u53EF\u7528");
      if (!/^image\/(jpeg|png|webp|gif|avif|bmp)$/i.test(file.type)) {
        throw new Error("\u8BF7\u9009\u62E9 PNG\u3001JPEG\u3001WebP \u7B49\u4F4D\u56FE");
      }
      const image = await decode(file);
      try {
        const edge = kind === "icon" ? 128 : 1920;
        const original = kind === "original";
        const blob = original ? file : await encode(image, edge, 0.93);
        const thumbBlob = await thumbnail(image);
        if (signal.aborted) throw signal.reason;
        return await db.addAsset({
          blob,
          thumbBlob,
          ...fit(image.width, image.height, original ? Infinity : edge)
        });
      } finally {
        image.close?.();
      }
    });
  }
  async function load(avatarKey, large) {
    if (avatarKey.startsWith("asset:")) {
      const asset2 = await db?.get("assets", avatarKey.slice(6));
      if (asset2)
        return { thumbBlob: asset2.thumbBlob, backdropBlob: asset2.blob };
      return;
    }
    const previous = await db?.get("coverCache", avatarKey).catch(storageWarning);
    const cached = large ? previous?.backdropBlob : previous?.thumbBlob;
    if (signal.aborted) return;
    if (saveData() && previous?.thumbBlob) return previous;
    const headers = {};
    if (cached && previous.lastModified)
      headers["If-Modified-Since"] = previous.lastModified;
    if (cached && previous.etag) headers["If-None-Match"] = previous.etag;
    try {
      const response = await fetch(avatarKey, {
        headers,
        credentials: "same-origin",
        cache: "no-store",
        signal
      });
      if (response.status === 304) return previous;
      if (response.status === 404 || response.status === 410) {
        urls.remove(avatarKey);
        await db?.delete("coverCache", avatarKey).catch(storageWarning);
        return;
      }
      if (!response.ok) return previous;
      const lastModified = response.headers.get("Last-Modified");
      const etag = response.headers.get("ETag");
      if (cached && lastModified && previous.lastModified === lastModified && etag === previous.etag)
        return previous;
      const image = await decode(await response.blob());
      try {
        const thumbBlob = await encode(image, 600, 0.85);
        const backdropBlob = large && !saveData() ? await encode(image, backdropLimit(navigator), 0.93) : null;
        const record = {
          avatarKey,
          lastModified,
          etag,
          thumbBlob,
          backdropBlob
        };
        if (!signal.aborted)
          await db?.put("coverCache", record).catch(storageWarning);
        return record;
      } finally {
        image.close?.();
      }
    } catch {
      return previous;
    }
  }
  function active2(img) {
    return !signal.aborted && img.isConnected && visible2.has(img);
  }
  function paint(img, item) {
    if (active2(img))
      img.src = img.hasAttribute("data-fl-large") && item.large || item.thumb;
  }
  function request(img) {
    let key;
    if (img.dataset.flAsset) key = "asset:" + img.dataset.flAsset;
    else {
      if (!img.dataset.flSrc) return;
      try {
        const base = new URL(location.href);
        const url = new URL(img.dataset.flSrc, base);
        if (url.protocol !== base.protocol || url.host !== base.host || url.username || url.password)
          return;
        key = url.href;
      } catch {
        return;
      }
    }
    const item = urls.get(key);
    if (item) {
      paint(img, item);
      if (key.startsWith("asset:") || Date.now() < item.expires && (!img.hasAttribute("data-fl-large") || item.large || saveData()))
        return;
    }
    if (pending.has(key)) {
      pending.get(key).add(img);
      return;
    }
    const targets = /* @__PURE__ */ new Set([img]);
    pending.set(key, targets);
    schedule(async () => {
      const wantsLarge = (node) => active2(node) && node.hasAttribute("data-fl-large");
      if (![...targets].some(active2)) return;
      const large = [...targets].some(wantsLarge);
      let record = await load(key, large);
      if (!signal.aborted && record && !record.backdropBlob && !large && !saveData() && [...targets].some(wantsLarge))
        record = await load(key, true);
      if (signal.aborted || !record?.thumbBlob) return;
      const entry = {
        thumb: URL.createObjectURL(record.thumbBlob),
        large: record.backdropBlob && URL.createObjectURL(record.backdropBlob),
        expires: Date.now() + 6e4
      };
      urls.set(key, entry);
      for (const node of targets) paint(node, entry);
    }).catch(storageWarning).finally(() => pending.delete(key));
  }
  const visible2 = /* @__PURE__ */ new Set();
  const tracked = /* @__PURE__ */ new Map();
  const observers = /* @__PURE__ */ new Map();
  function observerFor(container) {
    if (!globalThis.IntersectionObserver) return null;
    if (!observers.has(container)) {
      const observer = new IntersectionObserver(
        (entries, source) => {
          for (const { target, isIntersecting } of entries) {
            if (signal.aborted || tracked.get(target)?.observer !== source)
              continue;
            if (isIntersecting) {
              visible2.add(target);
              request(target);
            } else visible2.delete(target);
          }
        },
        { root: container }
      );
      observers.set(container, observer);
    }
    return observers.get(container);
  }
  function forget(img) {
    const { observer, recover } = tracked.get(img);
    observer?.unobserve?.(img);
    img.removeEventListener?.("error", recover);
    tracked.delete(img);
    visible2.delete(img);
    for (const targets of pending.values()) targets.delete(img);
  }
  function observe(root) {
    if (signal.aborted) return;
    const images = new Set(
      root.querySelectorAll("img[data-fl-src], img[data-fl-asset]")
    );
    const scroll = root.querySelector?.(".fl-body") ?? null;
    const used = /* @__PURE__ */ new Set();
    for (const img of tracked.keys()) {
      if (!images.has(img)) forget(img);
    }
    for (const img of images) {
      let recover = function() {
        if (thumb && img.src.startsWith("blob:") && img.getAttribute("src") !== thumb) {
          img.src = thumb;
        } else {
          img.removeAttribute("src");
        }
      };
      const container = img.closest?.(".fl-sheet, .fl-scroll, .fl-body") ?? scroll;
      used.add(container);
      if (tracked.get(img)?.container === container) continue;
      if (tracked.has(img)) forget(img);
      const observer = observerFor(container);
      const thumb = img.getAttribute?.("src");
      tracked.set(img, { observer, container, recover });
      img.addEventListener?.("error", recover);
      if (thumb && img.complete && !img.naturalWidth) recover();
      if (observer) observer.observe(img);
      else {
        visible2.add(img);
        request(img);
      }
    }
    for (const [container, observer] of observers) {
      if (!used.has(container)) {
        observer.disconnect();
        observers.delete(container);
      }
    }
  }
  return {
    observe,
    add,
    release(hash) {
      urls.remove("asset:" + hash);
      return db?.releaseAsset(hash);
    },
    destroy() {
      controller2.abort();
      for (const img of tracked.keys()) forget(img);
      for (const observer of observers.values()) observer.disconnect();
      observers.clear();
      urls.clear();
    }
  };
}

// src/adapters/native.js
var context = () => window.SillyTavern.getContext();
var find = (s) => document.querySelector(s);
var selectors = {
  import: "#character_import_button",
  create: "#rm_button_create",
  group: "#rm_button_group_chats",
  characters: "#rightNavDrawerIcon",
  api: "#API-status-top",
  world: "#WIDrawerIcon",
  preset: "#leftNavDrawerIcon",
  extensions: "#extensions-settings-button .drawer-icon",
  persona: "#persona-management-button .drawer-icon"
};
function clickFavorite(wanted) {
  const c = context(), avatar = c.characters[c.characterId]?.avatar;
  const star = find("#favorite_button");
  if (!star || c.menuType === "create" || !avatar || find("#avatar_url_pole")?.value !== avatar)
    return false;
  if (star.classList.contains("fav_on") !== wanted) star.click();
  return star.classList.contains("fav_on") === wanted;
}
async function refreshFavorites() {
  await Promise.allSettled([
    import("/script.js").then((m) => m.printCharacters?.(false)),
    import("/scripts/RossAscends-mods.js").then((m) => m.favsToHotswap?.())
  ]);
}
async function rememberCharacter(index) {
  try {
    const m = await import("/script.js");
    m.setActiveCharacter?.(String(index));
    m.setActiveGroup?.(null);
    context().saveSettingsDebounced?.();
  } catch {
  }
}
function nativeTarget(key) {
  const el = find(selectors[key] ?? "#fl-missing");
  if (!el) throw Error("\u5F53\u524D\u9152\u9986\u672A\u63D0\u4F9B\u6B64\u5165\u53E3\uFF0C\u8BF7\u4ECE\u539F\u751F\u83DC\u5355\u6253\u5F00");
  return () => {
    if (["create", "group"].includes(key) && !find("#rightNavDrawerIcon")?.classList.contains("openIcon"))
      find("#rightNavDrawerIcon")?.click();
    if (!el.classList.contains("openIcon")) el.click();
  };
}
var names = {
  leftNavDrawerIcon: "\u9884\u8BBE",
  WIDrawerIcon: "\u4E16\u754C\u4E66",
  "API-status-top": "API \u8FDE\u63A5",
  rightNavDrawerIcon: "\u89D2\u8272\u7BA1\u7406",
  "extensions-settings-button": "\u6269\u5C55\u7BA1\u7406",
  "persona-management-button": "\u4EBA\u8BBE\u7BA1\u7406"
};
function dockTargets() {
  const buttons = document.querySelectorAll(
    '#top-settings-holder .drawer-icon,#top-bar button,#extensionsMenu > div, [data-folio-launcher],body > :is(button,[role="button"],.floating-button,.floatingButton)'
  );
  const entries = /* @__PURE__ */ new Map();
  for (const el of buttons) {
    if (el.id.startsWith("fl-") || el.closest("#fl-host") || el.matches("[disabled]"))
      continue;
    if (el.parentElement === document.body && getComputedStyle(el).position !== "fixed")
      continue;
    const key = el.id || el.closest(".drawer")?.id || el.title || el.getAttribute("aria-label") || el.textContent?.trim();
    if (!key || entries.has(key) || key.length > 120) continue;
    const label = names[key] || el.title || el.getAttribute("aria-label") || el.textContent?.trim() || key;
    entries.set(key, {
      key,
      label: label.slice(0, 40),
      run: () => {
        if (el.isConnected && !el.classList.contains("openIcon")) el.click();
      }
    });
  }
  return [...entries.values()];
}
function conflicts() {
  const names2 = /* @__PURE__ */ new Set();
  for (const el of document.querySelectorAll('script[src*="/extensions/"]')) {
    const slug = el.src.match(/\/extensions\/(?:third-party\/)?([^/]+)/i)?.[1];
    if (slug && /(?:^|-)(?:st-mate|redbird-tools|pie-fontmanager)$/i.test(slug))
      names2.add(slug);
  }
  if (find("#st-mate, #stm-root")) names2.add("st-mate");
  if (find("#redbird-tools, #redbird-root")) names2.add("RedBird-Tools");
  return [...names2];
}

// src/views/ui.js
var esc = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
var icon = (name, size = 21, fill = false) => `<svg width="${Number(size)}" height="${Number(size)}" aria-hidden="true" fill="currentColor" viewBox="0 0 256 256"><use href="#fl-i-${esc(name)}${fill ? "-fill" : ""}"/></svg>`;
var btn = (action, html, cls = "", label = "") => `<button type="button" data-act="${esc(action)}" class="${esc(cls)}" ${label ? 'title="' + esc(label) + '" aria-label="' + esc(label) + '"' : ""}>${html}</button>`;
var ib = (action, n, label, size = 22) => btn(action, icon(n, size), "fl-icon", label);
var arrow = icon("chevron-right", 17);
var line = (action, html, rightHtml = arrow) => btn(action, `<span class="fl-row">${html}</span>${rightHtml}`, "fl-line");
var words = (b) => b.words == null ? "\u5B57\u6570\u5F85\u7EDF\u8BA1" : b.words >= 1e4 ? (b.words / 1e4).toFixed(1) + " \u4E07\u5B57" : b.words + " \u5B57";
function nativeThumbnail(id) {
  try {
    const ctx = globalThis.SillyTavern?.getContext?.();
    const url = ctx?.getThumbnailUrl?.("avatar", id);
    if (typeof url === "string" && url) return url;
  } catch {
  }
  return "/thumbnail?type=avatar&file=" + encodeURIComponent(id);
}
function cover(book, cls = "") {
  const large = cls.includes("fl-hero") || cls.includes("fl-halo");
  return `<span class="fl-art ${esc(cls)}"><span class="fl-letter">${esc(Array.from(book.name || "\u4E66")[0])}</span>${book.cover ? `<img alt="" decoding="async" src="${esc(nativeThumbnail(book.id))}" data-fl-src="${esc(book.cover)}" ${large ? "data-fl-large" : ""}>` : ""}</span>`;
}
function showSheet(root, title, content) {
  const slot = root.querySelector("#fl-modal");
  slot.innerHTML = `<div class="fl-overlay"><section class="fl-sheet" aria-label="${esc(title)}" role="dialog" aria-modal="true"><header class="fl-between"><h2>${esc(title)}</h2>${ib("close", "x", "\u5173\u95ED")}</header>${content}</section></div>`;
}

// src/views/reading.js
var tokens = (n) => n == null ? "Token \u5F85\u7EDF\u8BA1" : n.toLocaleString("zh-CN") + " Token";
function currentStats(b) {
  return [words(b), (b.floors ?? "\u2014") + " \u697C", tokens(b.tokens)].join(" \xB7 ");
}
function detailStats(b) {
  const total = b.allWords == null ? "\u5DF2\u7EDF\u8BA1 " + b.countedFiles + " / " + (b.fileCount ?? "\u2014") + " \u4EFD\u5B58\u6863" : currentStats({
    words: b.allWords,
    floors: b.allFloors,
    tokens: b.allTokens
  });
  return "<small>\u5F53\u524D\u5B58\u6863 \xB7 " + currentStats(b) + "</small><small>\u5168\u90E8\u5206\u652F\u5408\u8BA1 \xB7 " + total + "</small>";
}
function readingBar(api, books) {
  const ctx = api.context();
  const current = books.find(
    (b) => b.id === ctx.characters?.[ctx.characterId]?.avatar
  );
  const title = esc(current?.name || ctx.name2 || "\u5BF9\u8BDD");
  const info = current ? currentStats(current) : "\u5FEB\u6377\u5207\u5361";
  return `<header class="fl-reading-bar">
 ${ib("go:1", "arrow-left", "\u8FD4\u56DE\u4E66\u67B6")}
 ${btn(
    "read:switch",
    '<span class="fl-cut">' + title + "</span>" + icon("chevron-down", 15) + '<small class="fl-cut">' + info + "</small>",
    "fl-reading-name",
    "\u5FEB\u6377\u5207\u5361 \xB7 " + (current?.name || "\u5BF9\u8BDD")
  )}
 ${ib("read:toc", "list", "\u76EE\u5F55")}${ib("read:controls", "sliders-horizontal", "\u5BF9\u8BDD\u5FEB\u6377\u63A7\u5236")}${ib("palette", "palette", "\u8C03\u8272\u76D8")}
 </header>`;
}
function quickRows(api, query) {
  const q = query.trim().toLocaleLowerCase();
  const books = api.books().filter(
    (b) => [b.name, b.author, b.file].some(
      (s) => s?.toLocaleLowerCase().includes(q)
    )
  ).sort((a, b) => b.time - a.time);
  return books.slice(0, 24).map(
    (b) => line(
      "open:" + b.id,
      cover(b, "fl-round") + '<span class="fl-cut">' + esc(b.name) + "</span>"
    )
  ).join("") || "<p>\u6CA1\u6709\u5339\u914D\u7684\u89D2\u8272</p>";
}
function filterQuick(api, query) {
  const results = api.root.getElementById("fl-quick-results");
  if (!results) return;
  results.innerHTML = quickRows(api, query);
  api.refreshCovers();
}
function controls(api) {
  const ctx = api.context();
  const preset = Array.from(
    document.querySelectorAll("select[data-preset-manager-for]")
  ).find((el) => el.dataset.presetManagerFor === ctx.mainApi);
  const activeWorlds = document.querySelector("#world_info")?.selectedOptions;
  const entries = [
    [
      "api",
      "plug",
      "API \u8FDE\u63A5",
      ctx.onlineStatus === "no_connection" ? "\u672A\u8FDE\u63A5" : ctx.onlineStatus || ctx.mainApi
    ],
    [
      "preset",
      "sliders-horizontal",
      "\u9884\u8BBE",
      preset?.selectedOptions?.[0]?.textContent
    ],
    [
      "world",
      "book-open",
      "\u4E16\u754C\u4E66",
      activeWorlds?.length ? activeWorlds.length + " \u672C\u5168\u5C40\u542F\u7528" : "\u5168\u5C40\u4E0E\u89D2\u8272\u7ED1\u5B9A"
    ],
    ["persona", "user-circle", "\u4EBA\u8BBE", ctx.name1]
  ];
  const current = ctx.characters?.[ctx.characterId];
  return api.sheet(
    "\u5BF9\u8BDD\u5FEB\u6377\u63A7\u5236",
    (current ? line("details:" + current.avatar, icon("books") + "\u89D2\u8272\u4E0E\u5B58\u6863") : "") + '<p class="fl-control-hint">\u6253\u5F00\u9152\u9986\u539F\u751F\u9762\u677F</p>' + entries.map(
      ([key, sign, name, status]) => line(
        "native:" + key,
        icon(sign) + name,
        '<small class="fl-cut">' + esc(status || "\u67E5\u770B") + "</small>" + icon("chevron-right", 16)
      )
    ).join("") + line("dock", icon("puzzle-piece") + "\u63D2\u4EF6\u6536\u7EB3\u575E") + line("native:temp", icon("arrow-square-out") + "\u4E34\u65F6\u6536\u8D77\u5230\u539F\u751F\u9152\u9986")
  );
}
function directory(api, offset = 0) {
  const rows = api.context().chat || [];
  const end = Math.max(0, rows.length - offset), start = Math.max(0, end - 40);
  let html = start ? line("read:toc:" + (offset + 40), "\u66F4\u65E9\u7684\u697C\u5C42", icon("caret-up")) : "";
  for (let i2 = start; i2 < end; i2++) {
    const row = rows[i2];
    const label = plainText(row?.mes).slice(0, 48) || "\u65E0\u6B63\u6587";
    html += line(
      "read:jump:" + i2,
      "<small>#" + i2 + '</small><span class="fl-cut">' + esc(label) + "</span>"
    );
  }
  if (offset > 0)
    html += line(
      "read:toc:" + Math.max(0, offset - 40),
      "\u66F4\u65B0\u7684\u697C\u5C42",
      icon("caret-down")
    );
  api.sheet(
    "\u76EE\u5F55 \xB7 " + rows.length + " \u697C",
    '<div class="fl-directory">' + (html || "\u6682\u65E0\u697C\u5C42") + "</div>"
  );
}
async function readAction(api, value) {
  const [action, n] = value.split(":");
  if (action === "controls") return controls(api);
  if (action === "switch")
    return api.sheet(
      "\u5FEB\u6377\u5207\u5361",
      '<input class="fl-field" id="fl-quick-filter" type="search" placeholder="\u641C\u7D22\u89D2\u8272\u3001\u4F5C\u8005\u6216\u5B58\u6863" aria-label="\u641C\u7D22\u89D2\u8272"><div id="fl-quick-results">' + quickRows(api, "") + "</div>"
    );
  if (action === "toc") return directory(api, Number(n || 0));
  if (action === "jump") {
    api.close();
    await jumpToFloor(api.context(), Number(n), api.signal);
  }
}

// src/views/bookshelf/state.js
var defaults = {
  view: 0,
  stand: 1,
  sort: 0,
  cols: 3,
  wide: 5,
  radius: 8,
  badge: true,
  words: true,
  excludeGreeting: false,
  compact: false,
  cards: true,
  gap: 12,
  margin: 0,
  lines: true
};
var ranges = {
  view: [0, 3],
  stand: [0, 3],
  sort: [0, 3],
  cols: [2, 4],
  wide: [3, 8],
  radius: [0, 24],
  gap: [0, 32],
  margin: [0, 24]
};
function preferences(stored) {
  const result = { ...defaults };
  for (const [key, fallback] of Object.entries(defaults)) {
    const n = stored?.[key];
    if (typeof fallback === "boolean" && typeof n === "boolean")
      result[key] = n;
    if (ranges[key] && Number.isInteger(n)) {
      const [min, max2] = ranges[key];
      result[key] = Math.min(max2, Math.max(min, n));
    }
  }
  return result;
}
var children = (folders, id) => folders.filter((f) => f.parent === id).sort((a, b) => a.order - b.order);
function trail(folders, current) {
  const parents = new Map(folders.map((f) => [f.id, f]));
  const chain = [];
  while (parents.has(current)) {
    const f = parents.get(current);
    chain.unshift(f);
    parents.delete(current);
    current = f.parent;
  }
  return chain;
}
function move(items, from, to) {
  const copy = items.slice();
  const i2 = copy.indexOf(from), j = copy.indexOf(to);
  if (i2 >= 0 && j >= 0) copy.splice(j, 0, ...copy.splice(i2, 1));
  return copy;
}
function customOrder(books, custom) {
  const ids = new Set(books.map((b) => b.id));
  const sorted = custom.filter((id) => ids.delete(id));
  return [...sorted, ...ids];
}
var recent = (a, b) => (b.time || 0) - (a.time || 0);
function filterBooks(books, state, custom, folder) {
  const query = state.query.trim().toLocaleLowerCase();
  const inFolder = folder && new Set(folder.members);
  const filtered = books.filter((b) => {
    if (state.current === "fav" && !b.fav) return false;
    if (inFolder && !inFolder.has(b.id)) return false;
    if (state.tag && !b.tags.includes(state.tag)) return false;
    if (!query) return true;
    return [b.name, b.author, b.file, ...b.files].some(
      (v) => v && v.toLocaleLowerCase().includes(query)
    );
  });
  switch (state.prefs.sort) {
    case 1:
      return filtered.sort((a, b) => (b.words ?? -1) - (a.words ?? -1));
    case 2: {
      const collator = new Intl.Collator("zh-CN", { numeric: true });
      return filtered.sort((a, b) => collator.compare(a.name, b.name));
    }
    case 3: {
      const rank = new Map(custom.map((id, i2) => [id, i2]));
      return filtered.sort(
        (a, b) => (rank.get(a.id) ?? rank.size) - (rank.get(b.id) ?? rank.size)
      );
    }
    default:
      return filtered.sort(recent);
  }
}
function spineWidth({ words: words2, floors }) {
  const count = words2 ?? (floors || 0) * 400;
  return count < 1e4 ? 28 : count < 5e4 ? 36 : count < 2e5 ? 46 : 56;
}
function layout(books, prefs, width, narrow) {
  const boxes = [];
  const { view, gap, compact } = prefs;
  if (view === 3) {
    let row, used = 0;
    for (const book of books) {
      const size = spineWidth(book);
      if (!row || used + size > width - 32) {
        row = { y: boxes.length * 258, h: 218, w: width, x: 0, books: [] };
        boxes.push(row);
        used = 0;
      }
      used += size;
      row.books.push(book);
    }
  } else if (view === 2) {
    const h = compact ? 108 : narrow ? 148 : 164;
    books.forEach(
      (book, i2) => boxes.push({ y: i2 * (h + gap), h, w: width, x: 0, book })
    );
  } else {
    const cols = narrow ? prefs.cols : prefs.wide;
    const space = narrow ? 10 : 18;
    const w = (width - (cols - 1) * space) / cols;
    const bottom = Array(cols).fill(0);
    books.forEach((book, i2) => {
      const y = Math.min(...bottom), col = bottom.indexOf(y);
      const ratio = view === 1 ? [1, 4 / 3, 7 / 4][i2 % 3] : 4 / 3;
      const art2 = Math.round(w * ratio);
      const h = art2 + 57;
      boxes.push({ x: col * (w + space), y, w, h, art: art2, book });
      bottom[col] += h + (narrow ? 16 : 24);
    });
  }
  let height = 0, tallest = 0;
  for (const { y, h } of boxes) {
    height = Math.max(height, y + h);
    tallest = Math.max(tallest, h);
  }
  return { boxes, height, tallest };
}
function visible({ boxes, tallest }, start, end) {
  let lo = 0, hi = boxes.length;
  while (lo < hi) {
    const mid = lo + hi >>> 1;
    if (boxes[mid].y + tallest < start) lo = mid + 1;
    else hi = mid;
  }
  const visible2 = [];
  for (let i2 = lo; i2 < boxes.length && boxes[i2].y <= end; i2++)
    if (boxes[i2].y + boxes[i2].h >= start) visible2.push(i2);
  return visible2;
}

// src/views/bookshelf/cards.js
var cloth = [
  "#4a667b",
  "#703c3b",
  "#374965",
  "#40584c",
  "#735942",
  "#523f5b",
  "#427481"
];
var time = new Intl.DateTimeFormat("zh-CN", { dateStyle: "short" });
var asset = (hash) => `<img data-fl-asset="${esc(hash)}" alt="">`;
function art(book, fallback, cls = "") {
  return !book.cover && fallback ? `<span class="fl-art ${cls}">${asset(fallback)}</span>` : cover(book, cls);
}
function spine(book, i2, state, fallback) {
  const picked = state.selected.has(book.id);
  return `<button class="fl-spine ${picked ? "fl-picked" : ""}" data-fl-book="${esc(book.id)}"
    data-act="shelf-options:${esc(book.id)}" title="${esc(book.name)} \xB7 ${esc(words(book))}"
    style="width:${spineWidth(book)}px;height:${210 - i2 * 17 % 28}px;--fl-cloth:${cloth[i2 % cloth.length]}">
    ${art(book, fallback, "fl-round")}<b>${esc(book.name)}</b>${picked ? icon("check", 14) : ""}
  </button>`;
}
function tintSpine(img) {
  const spine2 = img.closest(".fl-spine");
  if (!spine2 || !img.naturalWidth) return;
  try {
    const canvas = document.createElement("canvas");
    canvas.height = canvas.width = 12;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, 12, 12);
    const pixels = ctx.getImageData(0, 0, 12, 12).data;
    const bins = /* @__PURE__ */ new Map();
    for (let i2 = 0; i2 < pixels.length; i2 += 4) {
      const [r, g, b, a] = pixels.subarray(i2, i2 + 4);
      if (a < 128 || Math.min(r, g, b) > 225 || Math.max(r, g, b) < 28)
        continue;
      const key = (r >> 5) * 64 + (g >> 5) * 8 + (b >> 5);
      const bin = bins.get(key) || [0, r, g, b];
      bin[0] += 1 + (Math.max(r, g, b) - Math.min(r, g, b)) / 35;
      bins.set(key, bin);
    }
    const tone = [...bins.values()].sort((a, b) => b[0] - a[0])[0]?.slice(1);
    if (!tone) return;
    const scale = Math.min(
      1,
      94 / (tone[0] * 0.25 + tone[1] * 0.65 + tone[2] * 0.1)
    );
    spine2.style.setProperty(
      "--fl-cloth",
      `rgb(${tone.map((c) => Math.round(c * scale)).join(",")})`
    );
  } catch {
  }
}
function tile(book, state, fallback) {
  const p = state.prefs;
  const { id, fav, floors } = book;
  const selected2 = state.selected.has(id);
  const control = state.batch ? btn(
    "shelf-item:" + id,
    selected2 ? icon("check", 18) : "",
    "fl-pick " + (selected2 ? "fl-picked" : ""),
    selected2 ? "\u53D6\u6D88\u9009\u62E9" : "\u9009\u62E9\u89D2\u8272"
  ) : btn(
    "shelf-fav:" + id,
    icon("star", 16, fav),
    "fl-fav " + (fav ? "fl-starred" : ""),
    fav ? "\u53D6\u6D88\u6536\u85CF" : "\u6536\u85CF"
  );
  const badge = p.badge && floors != null ? `<span class="fl-badge">\u5171 ${Number(floors)} \u697C</span>` : "";
  const portrait = art(book, fallback, "fl-cover").replace(
    /<\/span>$/,
    badge + "</span>"
  );
  const title = `<b class="fl-cut fl-grow">${esc(book.name)}</b>`;
  const action = "shelf-item:" + id;
  if (p.view === 2) {
    const sub = [book.file, book.author].filter(Boolean).join(" \xB7 ");
    const info = [words(book), book.time && time.format(book.time)].filter(Boolean).join(" \xB7 ");
    return `<article class="fl-card fl-ink">
      ${btn(action, portrait, "fl-rowcover", book.name)}
      <div class="fl-col fl-grow">
        <div class="fl-row">${btn(action, title, "fl-grow fl-blue fl-title")}${control}</div>
        ${btn(action, `<span class="fl-cut">${esc(sub)}</span><p>${esc(book.desc)}</p><small class="fl-cut">${esc(info)}</small>`, "fl-col fl-grow fl-book-summary")}
      </div>
      ${state.batch ? "" : ib("shelf-options:" + id, "ellipsis", "\u89D2\u8272\u64CD\u4F5C", 19)}
    </article>`;
  }
  return btn(action, portrait, "fl-tome", book.name) + `<div class="fl-row fl-book-name">${btn(action, title, "fl-title")}${control}</div><small class="fl-cut">${esc(p.words ? words(book) : book.file)}</small>`;
}
function renderBox(box, i2, state, fallback) {
  const node = document.createElement("div");
  node.className = "fl-bookbox";
  node.dataset.flIndex = i2;
  node.style.cssText = `left:${box.x}px;top:${box.y}px;width:${box.w}px;height:${box.h}px;--fl-cover-h:${box.art || 0}px`;
  if (box.books) {
    const books = box.books.map((b, j) => spine(b, j + i2 * 3, state, fallback)).join("");
    node.innerHTML = `<div class="fl-shelfrow">${books}<div class="fl-board"></div></div>`;
  } else {
    node.dataset.flBook = box.book.id;
    node.innerHTML = tile(box.book, state, fallback);
  }
  return node;
}
function mountCards(api, state, books, fallback) {
  const node = api.root.querySelector(".fl-book-window");
  if (!node) return () => {
  };
  const { scroll } = api;
  let frame, plan, width, narrow;
  function paint() {
    const w = node.clientWidth;
    if (!w || !node.isConnected) return;
    const small = matchMedia("(max-width: 740px)").matches;
    if (w !== width || narrow !== small) {
      plan = layout(books, state.prefs, width = w, narrow = small);
      node.style.height = plan.height + "px";
      node.replaceChildren();
    }
    const start = scroll.getBoundingClientRect().top - node.getBoundingClientRect().top;
    const pending = new Set(
      visible(plan, start - 12, start + scroll.clientHeight + 12)
    );
    let changed = false;
    for (const child of [...node.children]) {
      if (!pending.delete(+child.dataset.flIndex)) {
        child.remove();
        changed = true;
      }
    }
    for (const i2 of pending) {
      const box = renderBox(plan.boxes[i2], i2, state, fallback);
      const next = [...node.children].find(
        (child) => +child.dataset.flIndex > i2
      );
      node.insertBefore(box, next || null);
      changed = true;
    }
    if (changed) api.refreshCovers();
  }
  function schedule() {
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0;
        paint();
      });
  }
  const load = (event) => tintSpine(event.target);
  node.addEventListener("load", load, true);
  const observer = new ResizeObserver(schedule);
  observer.observe(node);
  observer.observe(scroll);
  scroll.addEventListener("scroll", schedule, { passive: true });
  paint();
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    scroll.removeEventListener("scroll", schedule);
    node.removeEventListener("load", load, true);
  };
}

// src/views/bookshelf/drag.js
function bindDrag(api, state, commit) {
  const { root, scroll } = api;
  let active2, hold, blockedUntil = 0;
  const signal = new AbortController();
  function listen(type, fn, options2 = {}) {
    root.addEventListener(type, fn, { ...options2, signal: signal.signal });
  }
  function start(e, point) {
    if (active2 || state.batch) return;
    const folder = e.target.closest("[data-fl-folder]");
    const node = folder || state.prefs.sort === 3 && e.target.closest("[data-fl-book]");
    if (!node || e.target.closest(".fl-fav,.fl-icon")) return;
    const touch = !!e.touches;
    active2 = {
      node,
      touch,
      x: point.clientX,
      y: point.clientY,
      key: folder ? "flFolder" : "flBook",
      area: folder ? node.parentElement : scroll
    };
    if (touch) hold = setTimeout(lift, 360);
    else active2.pointerId = e.pointerId;
  }
  function lift() {
    active2.lifted = true;
    if (!active2.touch) active2.node.setPointerCapture?.(active2.pointerId);
    active2.node.classList.add("fl-lift");
  }
  function move2(e, { clientX: x2, clientY: y }) {
    if (!active2) return;
    const { node, area, key, touch } = active2;
    if (!active2.lifted) {
      if (Math.hypot(x2 - active2.x, y - active2.y) < 6) return;
      if (touch) return finish(false);
      lift();
    }
    if (!e.cancelable && touch) return finish(false);
    e.preventDefault();
    const folder = key === "flFolder";
    const target = root.elementFromPoint(x2, y)?.closest(folder ? "[data-fl-folder]" : "[data-fl-book]");
    const rect = area.getBoundingClientRect();
    if (folder)
      area.scrollLeft += x2 < rect.left + 22 ? -12 : x2 > rect.right - 22 ? 12 : 0;
    else
      area.scrollTop += y < rect.top + 60 ? -16 : y > rect.bottom - 95 ? 16 : 0;
    active2.to?.classList.remove("fl-drop");
    active2.to = target && target !== node && area.contains(target) ? target : null;
    active2.to?.classList.add("fl-drop");
  }
  function finish(save) {
    clearTimeout(hold);
    if (!active2) return;
    const { node, key, to, lifted } = active2;
    active2 = null;
    node.classList.remove("fl-lift");
    to?.classList.remove("fl-drop");
    if (!lifted) return;
    blockedUntil = performance.now() + 320;
    if (save && to)
      commit(key, node.dataset[key], to.dataset[key]).catch(
        () => api.notify("\u6392\u5E8F\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")
      );
  }
  listen(
    "click",
    (e) => {
      if (performance.now() < blockedUntil) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    { capture: true }
  );
  listen("dragstart", (e) => {
    if (active2) e.preventDefault();
  });
  listen("contextmenu", (e) => {
    if (active2 || e.target.closest("[data-fl-folder]")) e.preventDefault();
  });
  listen("pointerdown", (e) => {
    if (e.button === 0 && e.pointerType !== "touch") start(e, e);
  });
  listen("pointermove", (e) => {
    if (!active2?.touch) move2(e, e);
  });
  listen("pointerup", () => {
    if (!active2?.touch) finish(true);
  });
  listen("pointercancel", () => {
    if (!active2?.touch) finish(false);
  });
  listen(
    "touchstart",
    (e) => e.touches.length === 1 ? start(e, e.touches[0]) : finish(false),
    { passive: true }
  );
  listen(
    "touchmove",
    (e) => {
      if (active2?.touch && e.touches.length) move2(e, e.touches[0]);
    },
    { passive: false }
  );
  listen("touchend", () => finish(true));
  listen("touchcancel", () => finish(false));
  return () => {
    signal.abort();
    finish(false);
  };
}

// src/views/bookshelf/folders.js
var imageInput = (key, label) => `<label class="fl-row fl-line fl-choose">${icon("image")}${label}
    <input hidden type="file" accept="image/png,image/jpeg,image/webp" data-fl-shelf="${esc(key)}">
  </label>`;
function createFolders(api, state) {
  const { folders, db, covers, sheet, notify: notify2 } = api;
  let pending = [], saving = false;
  const lookup = (id) => folders.find((f) => f.id === id);
  const current = () => lookup(state.current);
  const meta = () => lookup("fl-shelf") || {
    id: "fl-shelf",
    kind: "shelf",
    custom: [],
    fallback: "",
    slides: []
  };
  async function persist(records, removeId) {
    if (saving) throw Error("\u6B63\u5728\u4FDD\u5B58\u5206\u7C7B\uFF0C\u8BF7\u7A0D\u5019");
    saving = true;
    try {
      const updates = records.map((f) => ({ ...f, updatedAt: Date.now() }));
      await db.replaceFolders(updates, removeId);
      if (removeId && lookup(removeId))
        folders.splice(folders.indexOf(lookup(removeId)), 1);
      for (const f of updates) {
        const old = lookup(f.id);
        if (old) Object.assign(old, f);
        else folders.push(f);
      }
    } finally {
      saving = false;
    }
  }
  async function reorder(key, from, to) {
    if (key === "flBook") {
      const order = customOrder(api.books(), meta().custom);
      await persist([{ ...meta(), custom: move(order, from, to) }]);
    } else {
      const siblings = children(folders, lookup(from).parent);
      const order = move(siblings, lookup(from), lookup(to));
      await persist(
        order.map((f, i2) => ({ ...f, order: i2 })).filter(
          (f, i2) => f.id !== siblings[i2].id || f.order !== siblings[i2].order
        )
      );
    }
    api.draw();
  }
  function tab(f, active2) {
    const hash = f.cover || meta().fallback;
    return `<button data-act="shelf-go:${esc(f.id)}" data-fl-folder="${esc(f.id)}" class="${active2 ? "fl-on" : ""}">
      ${hash ? asset(hash) : ""}<span class="fl-cut">${esc(f.name)}</span></button>`;
  }
  function tabs() {
    const here = state.current;
    const path = trail(folders, here);
    const roots = children(folders, "all").map((f) => tab(f, f.id === path[0]?.id)).join("");
    const below = children(folders, here).map((f) => tab(f, false)).join("");
    const crumbs = path.map(
      (f, i2) => icon("chevron-right", 14) + btn(
        "shelf-go:" + f.id,
        esc(f.name),
        i2 === path.length - 1 ? "fl-on" : ""
      )
    ).join("");
    return `<nav class="fl-tabs fl-folders fl-scroll">
      ${btn("shelf-go:all", "\u5168\u90E8", here === "all" ? "fl-on" : "")}
      ${btn("shelf-go:fav", "\u6536\u85CF", here === "fav" ? "fl-on" : "")}
      ${roots}${ib("shelf-new:all", "plus", "\u65B0\u5EFA\u5206\u7C7B", 18)}
    </nav>` + (path.length ? `<div class="fl-row fl-trail fl-scroll">${btn("shelf-go:all", "\u4E66\u67B6")}${crumbs}${ib("shelf-edit:" + here, "ellipsis", "\u7BA1\u7406\u5206\u7C7B")}</div>
      <div class="fl-tabs fl-folders fl-scroll">${below}${btn("shelf-new:" + here, icon("plus", 16) + "\u4E0B\u7EA7\u5206\u7C7B")}</div>` : "");
  }
  function picker(id = "all", assign2 = false) {
    const parent = lookup(id);
    const list = children(folders, id);
    const path = parent ? line(
      "shelf-" + (assign2 ? "pick:" : "folders:") + parent.parent,
      icon("arrow-left") + "\u4E0A\u4E00\u7EA7",
      ""
    ) : "";
    const choose = assign2 && parent ? btn(
      "shelf-assign:" + id,
      "\u52A0\u5165\u300C" + esc(parent.name) + "\u300D",
      "fl-primary"
    ) : "";
    sheet(
      parent?.name || (assign2 ? "\u52A0\u5165\u5206\u7C7B" : "\u5206\u7C7B\u7BA1\u7406"),
      `<div class="fl-col">${path}${choose}${list.map(
        (f, i2) => `<div class="fl-row">
          ${btn("shelf-" + (assign2 ? "pick:" : "folders:") + f.id, icon("folder-tree", 18) + `<span class="fl-cut">${esc(f.name)}</span><small>${f.members.length}</small>`, "fl-grow fl-line")}
          ${assign2 ? ib("shelf-assign:" + f.id, "plus", "\u52A0\u5165\u6B64\u5206\u7C7B") : (i2 ? ib("shelf-up:" + f.id, "arrow-up", "\u4E0A\u79FB", 18) : "") + (i2 + 1 < list.length ? ib("shelf-down:" + f.id, "arrow-down", "\u4E0B\u79FB", 18) : "") + ib("shelf-edit:" + f.id, "ellipsis", "\u7BA1\u7406\u5206\u7C7B")}
        </div>`
      ).join("")}
        ${line((assign2 ? "shelf-newpick:" : "shelf-new:") + id, icon("plus") + (parent ? "\u65B0\u5EFA\u4E0B\u7EA7\u5206\u7C7B" : "\u65B0\u5EFA\u5206\u7C7B"))}
        ${!assign2 && parent ? line("shelf-edit:" + id, "\u7F16\u8F91\u5F53\u524D\u5206\u7C7B") : ""}
      </div>`
    );
  }
  function editor(f, parent) {
    sheet(
      f ? "\u7BA1\u7406\u5206\u7C7B" : parent === "all" ? "\u65B0\u5EFA\u5206\u7C7B" : "\u65B0\u5EFA\u4E0B\u7EA7\u5206\u7C7B",
      `<div class="fl-col"><input class="fl-field" id="fl-folder-name" aria-label="\u5206\u7C7B\u540D\u79F0" maxlength="40" placeholder="\u5206\u7C7B\u540D\u79F0" value="${esc(f?.name)}">
        ${btn(f ? "shelf-rename:" + f.id : "shelf-create:" + parent, f ? "\u4FDD\u5B58\u540D\u79F0" : "\u521B\u5EFA", "fl-primary")}
        ${f ? line("shelf-cover:" + f.id, "\u5206\u7C7B\u5C01\u9762") + line("shelf-disband:" + f.id, "\u89E3\u6563\u5206\u7C7B") : ""}
      </div>`
    );
  }
  function assign(ids) {
    pending = ids;
    picker("all", true);
  }
  function gallery(f) {
    const hash = f ? f.cover : meta().fallback;
    const item = (hash2, key) => `<div class="fl-row fl-asset">${asset(hash2)}${ib("shelf-clear:" + key, "x", "\u79FB\u9664\u56FE\u7247")}</div>`;
    sheet(
      f ? "\u5206\u7C7B\u5C01\u9762" : "\u5C01\u9762\u56FE\u96C6",
      (hash ? item(hash, f?.id || "fallback") : "") + imageInput(
        f?.id || "fallback",
        f ? "\u9009\u62E9\u5206\u7C7B\u5C01\u9762" : "\u9ED8\u8BA4\u5C01\u9762 \xB7 \u5206\u7C7B\u548C\u65E0\u56FE\u89D2\u8272"
      ) + (f ? "" : imageInput("slide", "\u6DFB\u52A0\u5C55\u793A\u53F0\u8F6E\u64AD\u56FE") + meta().slides.map((hash2, i2) => item(hash2, String(i2))).join(""))
    );
    api.refreshCovers();
  }
  async function image(key, file) {
    const folder = lookup(key);
    if (file && key === "slide" && meta().slides.length >= 12)
      return notify2("\u8F6E\u64AD\u56FE\u6700\u591A 12 \u5F20");
    const hash = file ? await covers.add(file) : "";
    const record = { ...folder || meta() };
    let old;
    if (folder || key === "fallback") {
      const field = folder ? "cover" : "fallback";
      old = record[field];
      record[field] = hash;
    } else {
      record.slides = [...record.slides];
      if (hash) record.slides.push(hash);
      else [old] = record.slides.splice(Number(key), 1);
    }
    try {
      await persist([record]);
    } catch (error) {
      if (hash) await covers.release(hash);
      throw error;
    }
    if (old) await covers.release(old);
    if (key === "slide") {
      state.prefs.stand = 3;
      api.save();
    }
    state.slide = 0;
    api.draw();
    gallery(folder);
  }
  async function action(name, id) {
    const f = lookup(id);
    switch (name) {
      case "folders":
        return picker(id || "all");
      case "pick":
        return picker(id, true);
      case "new":
        pending = [];
        return editor(null, id || "all");
      case "newpick":
        return editor(null, id || "all");
      case "edit":
        return editor(f);
      case "cover":
        return gallery(f);
      case "gallery":
        return gallery();
      case "clear":
        return image(id);
      case "up":
      case "down": {
        const siblings = children(folders, f.parent);
        const next = siblings.indexOf(f) + (name === "up" ? -1 : 1);
        await reorder("flFolder", f.id, siblings[next].id);
        return picker(f.parent);
      }
      case "rename":
      case "create": {
        const label = api.root.querySelector("#fl-folder-name").value.trim();
        if (!label || ["\u5168\u90E8", "\u6536\u85CF"].includes(label))
          return notify2("\u8BF7\u4F7F\u7528\u6709\u6548\u7684\u5206\u7C7B\u540D\u79F0");
        const rename = name === "rename";
        const parent = rename ? f.parent : id;
        const siblings = children(folders, parent);
        if (siblings.some((item) => item.name === label && item !== f))
          return notify2("\u540C\u7EA7\u5206\u7C7B\u540D\u79F0\u5DF2\u5B58\u5728");
        const next = rename ? { ...f } : {
          id: "fl-f-" + crypto.getRandomValues(new Uint32Array(3)).join("-"),
          parent,
          order: (siblings.at(-1)?.order ?? -1) + 1,
          members: [],
          cover: ""
        };
        await persist([{ ...next, name: label }]);
        if (!rename && pending.length) return picker(next.id, true);
        state.current = next.id;
        break;
      }
      case "disband":
        return sheet(
          "\u89E3\u6563\u5206\u7C7B",
          `<div class="fl-col"><p>\u89E3\u6563\u300C${esc(f.name)}\u300D\u540E\uFF0C\u4E0B\u7EA7\u5206\u7C7B\u4F1A\u79FB\u5230\u4E0A\u4E00\u7EA7\u3002\u6240\u6709\u89D2\u8272\u5361\u548C\u5B58\u6863\u90FD\u4F1A\u4FDD\u7559\u3002</p>${btn("shelf-remove:" + id, "\u786E\u8BA4\u89E3\u6563", "fl-primary")}</div>`
        );
      case "remove": {
        const siblings = children(folders, f.parent);
        const order = (siblings.at(-1)?.order ?? -1) + 1;
        await persist(
          children(folders, id).map((item, i2) => ({
            ...item,
            order: order + i2,
            parent: f.parent
          })),
          id
        );
        if (f.cover) await covers.release(f.cover);
        state.current = f.parent;
        break;
      }
      case "assign":
      case "unassign": {
        const ids = new Set(f.members);
        for (const book of name === "assign" ? pending : state.selected)
          name === "assign" ? ids.add(book) : ids.delete(book);
        await persist([{ ...f, members: [...ids] }]);
        notify2(
          name === "assign" ? "\u5DF2\u52A0\u5165\u300C" + f.name + "\u300D" : "\u5DF2\u4ECE\u5F53\u524D\u5206\u7C7B\u79FB\u9664"
        );
        pending = [];
        state.selected.clear();
        state.batch = false;
        break;
      }
      default:
        return;
    }
    api.close();
    api.draw();
  }
  return { action, tabs, assign, image, meta, current, reorder };
}

// src/views/bookshelf/settings.js
var views = ["\u7F51\u683C", "\u6D41\u5F0F", "\u5217\u8868", "\u4EFF\u771F\u4E66\u810A"];
var signs = ["layout-grid", "panels-top-left", "list", "library-big"];
var sorts = ["\u6700\u8FD1\u6E38\u73A9", "\u5B57\u6570", "\u540D\u79F0", "\u81EA\u5B9A\u4E49"];
function header(state) {
  return ib(
    "shelf-search",
    state.search ? "x" : "search",
    state.search ? "\u5173\u95ED\u641C\u7D22" : "\u641C\u7D22\u89D2\u8272"
  ) + ib("shelf-views", signs[state.prefs.view], "\u4E66\u67B6\u89C6\u56FE") + ib("shelf-menu", "circle-ellipsis", "\u66F4\u591A", 24);
}
function menu(current) {
  return line("shelf-batch", icon("check") + "\u6279\u91CF\u9009\u62E9") + line(
    "shelf-new:" + (current?.id || "all"),
    icon("plus") + (current ? "\u65B0\u5EFA\u4E0B\u7EA7\u5206\u7C7B" : "\u65B0\u5EFA\u5206\u7C7B")
  ) + line("shelf-folders", icon("folder-tree") + "\u5206\u7C7B\u7BA1\u7406") + (current ? line("shelf-cover:" + current.id, icon("image") + "\u5206\u7C7B\u5C01\u9762") + line("shelf-disband:" + current.id, icon("x") + "\u89E3\u6563\u5206\u7C7B") : "") + line("shelf-native:import", icon("book-image") + "\u5BFC\u5165\u89D2\u8272\u5361") + line("shelf-native:create", icon("user-round") + "\u65B0\u5EFA\u89D2\u8272\u5361") + line("shelf-native:group", icon("users") + "\u65B0\u5EFA\u7FA4\u804A") + line("shelf-settings", icon("sliders-horizontal") + "\u4E66\u67B6\u8BBE\u7F6E") + line("shelf-gallery", icon("gallery-horizontal") + "\u5C01\u9762\u56FE\u96C6") + line("shelf-sort-menu", icon("arrow-down") + "\u6392\u5E8F");
}
function options(book) {
  return line("shelf-open:" + book.id, icon("book-open") + "\u7EE7\u7EED\u5BF9\u8BDD") + line("shelf-item:" + book.id, icon("info") + "\u67E5\u770B\u8BE6\u60C5") + line(
    "shelf-fav:" + book.id,
    icon("star", 21, book.fav) + (book.fav ? "\u53D6\u6D88\u6536\u85CF" : "\u52A0\u5165\u6536\u85CF")
  ) + line("shelf-add:" + book.id, icon("folder-tree") + "\u52A0\u5165\u5206\u7C7B");
}
function chooser(key, prefs) {
  return (key === "view" ? views : sorts).map(
    (label, i2) => line(
      "shelf-" + key + ":" + i2,
      (key === "view" ? icon(signs[i2], 21, i2 === prefs[key]) : "") + label,
      i2 === prefs[key] ? icon("check") : ""
    )
  ).join("") + line("shelf-settings", "\u4E66\u67B6\u8BBE\u7F6E");
}
function settings(p) {
  const toggle = (key, label) => line(
    "shelf-toggle:" + key,
    label,
    icon(p[key] ? "toggle-right" : "toggle-left", 28)
  );
  const range = (key, label) => `<label class="fl-line fl-row">${label}
    <input type="range" data-fl-shelf="${key}" min="${ranges[key][0]}" max="${ranges[key][1]}" value="${p[key]}">
    <output>${p[key]}</output></label>`;
  const segment = (key, labels) => `<div class="fl-segment">${labels.map(
    (label, i2) => btn("shelf-pref:" + key + ":" + i2, label, i2 === p[key] ? "fl-on" : "")
  ).join("")}</div>`;
  const list = toggle("cards", "\u5361\u7247\u6A21\u5F0F") + toggle("compact", "\u7D27\u51D1\u6A21\u5F0F") + toggle("lines", "\u663E\u793A\u5206\u5272\u7EBF") + range("gap", "\u884C\u95F4\u8DDD (px)") + range("margin", "\u5DE6\u53F3\u8FB9\u8DDD (px)");
  const grid = range("cols", "\u79FB\u52A8\u7AEF\u5217\u6570") + range("wide", "\u5BBD\u5C4F\u5217\u6570") + range("radius", "\u5C01\u9762\u5706\u89D2 (px)") + toggle("words", "\u663E\u793A\u5B57\u6570");
  return `<div class="fl-col fl-preferences">
      <b>\u5F53\u524D\u5B58\u6863\u7EDF\u8BA1</b>
      ${toggle("excludeGreeting", "\u6392\u9664\u7B2C 0 \u697C\u5F00\u573A\u767D")}
      <b>\u5C55\u793A\u53F0</b>${segment("stand", ["\u9690\u85CF", "\u6536\u85CF", "\u6700\u8FD1\u5728\u804A", "\u8F6E\u64AD\u56FE"])}
      ${p.stand === 3 ? line("shelf-gallery", icon("image") + "\u7BA1\u7406\u8F6E\u64AD\u56FE") : ""}
      <b>\u6392\u5E8F</b>${segment("sort", sorts)}
      <b>\u89C6\u56FE</b>${segment("view", views)}
    </div>` + (p.view === 3 ? "<p class='fl-line'>\u4E66\u810A\u968F\u5B57\u6570\u589E\u539A\uFF0C\u8F7B\u89E6\u4E66\u810A\u7EE7\u7EED\u5BF9\u8BDD\u6216\u67E5\u770B\u8BE6\u60C5\u3002\u6B64\u89C6\u56FE\u4F1A\u9690\u85CF\u5C55\u793A\u53F0\u3002</p>" : (p.view === 2 ? list : grid) + toggle("badge", "\u663E\u793A\u697C\u5C42\u89D2\u6807"));
}

// src/views/bookshelf/index.js
function search(state, books) {
  if (!state.search) return "";
  const tags = [...new Set(books.flatMap((b) => b.tags))].filter(Boolean).sort();
  return `<div class="fl-row fl-search">${icon("search")}
    <input type="search" id="fl-shelf-query" data-fl-shelf="query" aria-label="\u641C\u7D22\u89D2\u8272\u3001\u4F5C\u8005\u6216\u5B58\u6863" placeholder="\u89D2\u8272\u3001\u4F5C\u8005\u6216\u5B58\u6863" value="${esc(state.query)}">
    ${btn("shelf-tags", "\u6807\u7B7E" + icon("chevron-down", 14), state.tag ? "fl-on" : "")}</div>` + (state.tags ? `<div class="fl-row fl-scroll fl-tags">
      ${tags.length ? ["", ...tags].map((tag) => btn("shelf-tag:" + tag, esc(tag || "\u5168\u90E8\u6807\u7B7E"), tag === state.tag ? "fl-on" : "")).join("") : "\u6682\u65E0\u539F\u751F\u6807\u7B7E"}
    </div>` : "");
}
function stand(state, books, meta) {
  const { view, stand: stand2 } = state.prefs;
  if (!stand2 || view === 3 || state.search || state.batch || state.current !== "all")
    return "";
  if (stand2 === 3) {
    const n = meta.slides.length;
    if (!n)
      return btn(
        "shelf-gallery",
        icon("image") + "\u6DFB\u52A0\u5C55\u793A\u53F0\u8F6E\u64AD\u56FE",
        "fl-soft"
      );
    return `<div class="fl-carousel">${asset(meta.slides[state.slide % n])}
      ${n > 1 ? ib("shelf-slide:-1", "chevron-left", "\u4E0A\u4E00\u5F20") + ib("shelf-slide:1", "chevron-right", "\u4E0B\u4E00\u5F20") : ""}
    </div>`;
  }
  const top = books.filter((b) => stand2 === 1 ? b.fav : b.time || b.file).sort(recent).slice(0, 4);
  if (!top.length) return "";
  if (top.length > 1) [top[0], top[1]] = [top[1], top[0]];
  return `<div class="fl-show">${top.map(
    (b) => btn("shelf-item:" + b.id, art(b, meta.fallback, "fl-cover"), "", b.name)
  ).join("")}<div class="fl-board"></div></div>`;
}
function batchBar(state, here, list) {
  const all = list.every((b) => state.selected.has(b.id));
  return `<div class="fl-batch fl-row fl-card">
    <b>\u5DF2\u9009 ${state.selected.size}</b>
    ${btn("shelf-all", all ? "\u53D6\u6D88\u5168\u9009" : "\u5168\u9009")}
    ${btn("shelf-assign-list", "\u52A0\u5165\u5206\u7C7B")}
    ${here ? btn("shelf-unassign:" + here.id, "\u79FB\u51FA\u5206\u7C7B") : ""}
    ${btn("shelf-favs:1", "\u6536\u85CF")}${btn("shelf-favs:0", "\u53D6\u6D88\u6536\u85CF")}
    ${btn("shelf-batch", "\u5B8C\u6210", "fl-blue")}
  </div>`;
}
function createShelf(api) {
  const { root, settings: bag, sheet, scroll, close, notify: notify2 } = api;
  const prefs = bag.shelf = preferences(bag.shelf);
  const state = {
    prefs,
    current: "all",
    search: false,
    query: "",
    tag: "",
    tags: false,
    selected: /* @__PURE__ */ new Set(),
    batch: false,
    slide: 0
  };
  const folders = createFolders(api, state);
  const unbind = bindDrag(api, state, folders.reorder);
  let list, cleanup, timer, busy = false;
  function results() {
    const books = api.books(), meta = folders.meta(), here = folders.current();
    list = filterBooks(books, state, meta.custom, here);
    const classes = prefs.view !== 2 ? "" : [
      "fl-list",
      prefs.compact && "fl-compact",
      prefs.lines && "fl-lines",
      !prefs.cards && "fl-plain"
    ].filter(Boolean).join(" ");
    return stand(state, books, meta) + (state.batch ? batchBar(state, here, list) : `<div class="fl-between fl-view"><span class="fl-muted">\u5171 ${list.length} \u5F20\u89D2\u8272\u5361</span>
        ${btn("shelf-settings", icon("sliders-horizontal", 18) + "\u4E66\u67B6\u8BBE\u7F6E")}</div>`) + (prefs.sort === 3 && !state.batch ? "<p class='fl-muted fl-hint'>\u957F\u6309\u62D6\u52A8\u89D2\u8272\u5361\u8C03\u6574\u987A\u5E8F</p>" : "") + (list.length ? `<div class="fl-book-window ${classes}" style="--fl-radius:${prefs.radius}px;--fl-space:${prefs.gap}px;margin-inline:${prefs.view === 2 ? prefs.margin : 0}px"></div>` : `<div class="fl-card fl-col fl-muted">${!books.length ? "\u4E66\u67B6\u8FD8\u662F\u7A7A\u7684" + btn("shelf-native:import", "\u5BFC\u5165\u89D2\u8272\u5361", "fl-soft") : here && !state.query && !state.tag ? "\u5206\u7C7B\u8FD8\u6CA1\u6709\u89D2\u8272" + btn("shelf-choose", "\u4ECE\u5168\u90E8\u89D2\u8272\u4E2D\u9009\u62E9", "fl-soft") : "\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u89D2\u8272\u5361"}</div>`);
  }
  function render() {
    return folders.tabs() + search(state, api.books()) + `<section id="fl-results">${results()}</section>`;
  }
  function nextSlide(step) {
    const { slides } = folders.meta();
    const img = root.querySelector(".fl-carousel img");
    if (!img || !slides.length) return;
    state.slide = (state.slide + slides.length + step) % slides.length;
    img.outerHTML = asset(slides[state.slide]);
    api.refreshCovers();
  }
  function afterRender() {
    clearInterval(timer);
    cleanup?.();
    const section = root.querySelector("#fl-results");
    if (!section) return;
    cleanup = mountCards(api, state, list, folders.meta().fallback);
    if (section.querySelector(".fl-carousel button") && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      timer = setInterval(() => {
        if (!document.hidden) nextSlide(1);
      }, 6e3);
    for (const strip of root.querySelectorAll(
      ".fl-folders,.fl-trail,.fl-tags"
    )) {
      const active2 = strip.querySelector(".fl-on");
      if (active2) strip.scrollLeft = active2.offsetLeft - strip.clientWidth / 2;
    }
  }
  function refresh() {
    const target = root.querySelector("#fl-results");
    if (!target) return;
    target.innerHTML = results();
    afterRender();
    api.refreshCovers();
  }
  function input(el) {
    const key = el.dataset.flShelf;
    if (key === "query") {
      state.query = el.value;
      refresh();
    } else if (el.type === "file" && el.files[0]) {
      const file = el.files[0];
      el.value = "";
      return folders.image(key, file);
    } else if (el.type === "range" && Object.hasOwn(ranges, key)) {
      prefs[key] = preferences({ [key]: +el.value })[key];
      el.nextElementSibling.value = prefs[key];
      refresh();
      api.save();
    }
  }
  async function favorites(wanted) {
    if (!state.selected.size || busy) return;
    busy = true;
    try {
      const books = api.books().filter((b) => state.selected.has(b.id) && b.fav !== wanted);
      for (const b of books) await api.favorite(b.id, wanted);
      state.batch = false;
      state.selected.clear();
    } finally {
      busy = false;
      api.draw();
    }
  }
  async function action(key, value) {
    const name = key.replace(/^shelf-/, "");
    const selected2 = state.selected;
    const book = () => api.books().find((b) => b.id === value);
    switch (name) {
      case "native":
        close();
        return api.native(value);
      case "open":
        close();
        return api.open(value);
      case "menu":
        return sheet("\u4E66\u67B6", menu(folders.current()));
      case "settings":
        return sheet("\u4E66\u67B6\u8BBE\u7F6E", settings(prefs));
      case "views":
        return sheet("\u4E66\u67B6\u89C6\u56FE", chooser("view", prefs));
      case "sort-menu":
        return sheet("\u6392\u5E8F", chooser("sort", prefs));
      case "view":
      case "sort":
        prefs[name] = preferences({ [name]: +value })[name];
        close();
        api.save();
        scroll.scrollTop = 0;
        return api.draw();
      case "pref":
      case "toggle": {
        const [field, n] = value.split(":");
        if (!Object.hasOwn(defaults, field)) return;
        prefs[field] = preferences({
          [field]: name === "toggle" ? !prefs[field] : +n
        })[field];
        api.save();
        if (field === "excludeGreeting") api.bridge.refreshCounts();
        refresh();
        const top = root.querySelector(".fl-sheet")?.scrollTop || 0;
        sheet("\u4E66\u67B6\u8BBE\u7F6E", settings(prefs));
        root.querySelector(".fl-sheet").scrollTop = top;
        return;
      }
      case "slide":
        return nextSlide(+value);
      case "search":
        state.search = !state.search;
        state.query = state.tag = "";
        state.tags = false;
        api.draw();
        root.querySelector("#fl-shelf-query")?.focus();
        return;
      case "tags":
        state.tags = !state.tags;
        return api.draw();
      case "tag":
        state.tag = value || "";
        return api.draw();
      case "go":
        state.current = value;
        scroll.scrollTop = 0;
        return api.draw();
      case "options":
        if (!state.batch) return sheet(book().name, options(book()));
      // Selecting a spine while in batch mode follows the other layouts.
      case "item":
        if (!state.batch) {
          close();
          return api.details(value);
        }
        selected2.has(value) ? selected2.delete(value) : selected2.add(value);
        return refresh();
      case "add":
        return folders.assign([value]);
      case "fav":
        close();
        return api.favorite(value, !book().fav);
      case "choose":
        state.current = "all";
        state.batch = false;
      case "batch":
        close();
        state.batch = !state.batch;
        selected2.clear();
        return api.draw();
      case "all": {
        const remove = list.every((b) => selected2.has(b.id));
        for (const b of list)
          remove ? selected2.delete(b.id) : selected2.add(b.id);
        return refresh();
      }
      case "favs":
        return favorites(value === "1");
      case "assign-list":
        return selected2.size ? folders.assign([...selected2]) : notify2("\u8BF7\u5148\u9009\u62E9\u89D2\u8272\u5361");
      default:
        return folders.action(name, value);
    }
  }
  return {
    header: () => header(state),
    render,
    afterRender,
    input,
    action,
    destroy() {
      cleanup?.();
      clearInterval(timer);
      unbind();
    }
  };
}

// src/views/shell.js
var pages = ["\u9996\u9875", "\u4E66\u67B6", "\u7EDF\u8BA1", "\u6211\u7684"];
var navIcons = ["house", "library", "chart-column", "user-round"];
var nativeBtn = (key, name, sign) => line("native:" + key, icon(sign) + name);
var lastTime = (b) => b.time ? new Date(b.time).toLocaleDateString("zh-CN") : "\u6682\u65E0\u8BB0\u5F55";
function links(page, mobile) {
  return `<nav class="fl-links ${mobile ? "fl-nav" : "fl-col"}">${pages.map((p, i2) => btn("go:" + i2, icon(navIcons[i2], 23, i2 === page) + p, page === i2 ? "fl-on" : "")).join("")}</nav>`;
}
function quick(b, reading = false) {
  return btn(
    (reading ? "open:" : "details:") + b.id,
    cover(b, "fl-round") + `<span class="fl-cut">${esc(b.name)}<small class="fl-cut">${esc(b.file || b.author || "\u65B0\u6545\u4E8B")}</small></span>`,
    "fl-quick"
  );
}
function side(api, books) {
  const fav = api.state.quick;
  const rows = (fav ? books.filter((b) => b.fav) : books).slice(0, 8);
  return `<div class="fl-logo fl-row"><span class="fl-blue">${icon("book-open", 38, true)}</span>Folio</div>
 ${links(api.state.page, false)}
 <div class="fl-switch fl-row">${btn("quick:0", "\u6700\u8FD1\u5728\u804A", fav ? "" : "fl-on")}\xB7${btn("quick:1", "\u6536\u85CF", fav ? "fl-on" : "")}</div>
 <div class="fl-grow fl-scroll">${rows.map((b) => quick(b, api.state.reading)).join("") || "<small>\u6682\u65E0\u89D2\u8272</small>"}</div>
 <footer class="fl-sidefoot fl-between">${btn("go:3", icon("user-circle", 28) + esc(api.context().name1 || "\u6211\u7684"), "fl-cut") + ib("dock", "puzzle-piece", "\u63D2\u4EF6\u6536\u7EB3\u575E")}</footer>`;
}
function home(api, books) {
  if (!books.length)
    return `<section class="fl-card fl-ink fl-empty fl-col"><h2>\u7B2C\u4E00\u672C\u6545\u4E8B</h2><p>\u4ECE\u9152\u9986\u5BFC\u5165\u89D2\u8272\u5361\uFF0C\u6216\u521B\u5EFA\u4E00\u4E2A\u65B0\u89D2\u8272\u3002</p>${btn("native:import", "\u5BFC\u5165\u89D2\u8272\u5361", "fl-primary") + btn("native:create", "\u65B0\u5EFA\u89D2\u8272\u5361", "fl-soft")}</section>`;
  const i2 = api.state.slide % Math.min(5, books.length), b = books[i2];
  const stats2 = [
    ["stack", b.floors == null ? "\u697C\u5C42\u5F85\u7EDF\u8BA1" : b.floors + " \u697C"],
    ["book-open", words(b)],
    ["clock", lastTime(b)]
  ];
  return `<div class="fl-home fl-col">
 <section class="fl-card fl-current">
 ${cover(b, "fl-halo")}<div class="fl-panorama"></div>
 <div class="fl-between fl-herotop"><h2 class="fl-row"><span class="fl-blue">${icon("book-open", 24, true)}</span>\u6B63\u5728\u7EE7\u7EED\u7684\u6545\u4E8B</h2>
 <div class="fl-row fl-stepper">${books.length > 1 ? ib("slide:-1", "chevron-left", "\u4E0A\u4E00\u4F4D\u89D2\u8272", 18) + ib("slide:1", "chevron-right", "\u4E0B\u4E00\u4F4D\u89D2\u8272", 18) : ""}</div></div>
 <div class="fl-story">
 ${btn("details:" + b.id, cover(b, "fl-cover fl-hero"), "fl-hardcover", b.name + " \xB7 \u67E5\u770B\u8BE6\u60C5")}
 <div class="fl-blurb">${btn("details:" + b.id, esc(b.name), "fl-name fl-cut")}<p class="fl-cut">${esc(b.file || "\u65B0\u5BF9\u8BDD")}</p></div>
 <div class="fl-badges">${stats2.map(([n, t]) => `<span>${icon(n, 16)}${t}</span>`).join("")}</div>
 <p class="fl-quote">${esc((b.quote || b.desc || "\u7FFB\u5F00\u6545\u4E8B\uFF0C\u5F00\u59CB\u5BF9\u8BDD\u3002").slice(0, 90))}</p>
 ${btn("open:" + b.id, (b.floors === 0 ? "\u5F00\u59CB\u5BF9\u8BDD" : "\u7EE7\u7EED\u5BF9\u8BDD") + icon("arrow-right", 19), "fl-primary")}
 </div></section>
 ${summary(books)}
 <section class="fl-card"><div class="fl-between"><h2>\u6700\u8FD1\u5728\u804A</h2>${btn("go:1", "\u67E5\u770B\u4E66\u67B6" + arrow, "fl-blue")}</div>
 <div class="fl-recent">${books.slice(0, 6).map((b2) => quick(b2)).join("")}</div></section></div>`;
}
function summary(books) {
  return `<div class="fl-numbers">${[
    ["go:1", "books", "\u4E66\u67B6\u89D2\u8272", books.length, "\u5F20"],
    ["quickFav", "star", "\u6536\u85CF\u89D2\u8272", books.filter((b) => b.fav).length, "\u5F20"],
    [
      "go:2",
      "stack",
      "\u5DF2\u7EDF\u8BA1\u89D2\u8272",
      books.filter((b) => b.words != null).length,
      "\u5F20"
    ]
  ].map(
    ([a, n, t, v, u]) => btn(
      a,
      `<span class="fl-statIcon">${icon(n, 25)}</span><span class="fl-statText"><small>${t}</small><span><b>${v}</b> ${u}</span></span>`,
      "fl-card"
    )
  ).join("")}</div>`;
}
function stats(books) {
  const counted = books.filter((b) => b.words != null).sort((a, b) => b.words - a.words);
  return `<div class="fl-col">${summary(books)}
 <section class="fl-card"><h2>\u5F53\u524D\u5B58\u6863\u5B57\u6570</h2><p class="fl-muted">\u6BCF\u4F4D\u89D2\u8272\u53EA\u8BA1\u5165\u5F53\u524D\u6D3B\u8DC3\u5B58\u6863\u3002\u5168\u90E8\u5206\u652F\u5408\u8BA1\u89C1\u89D2\u8272\u8BE6\u60C5\u3002</p>
 <h2 class="fl-blue fl-period">${words({ words: counted.reduce((total, b) => total + b.words, 0) })}</h2>
 ${counted.slice(0, 15).map(
    (b) => line(
      "details:" + b.id,
      cover(b, "fl-round") + esc(b.name),
      words(b) + (b.tokens == null ? "" : " \xB7 " + b.tokens + " Token")
    )
  ).join("")}</section></div>`;
}
function profile(api) {
  return `<div class="fl-profile fl-col">
 ${btn("native:persona", icon("user-circle", 42) + '<h2 class="fl-grow">' + esc(api.context().name1 || "\u6211\u7684\u4EBA\u8BBE") + "</h2>" + arrow, "fl-person")}
 <h3>\u4E66\u67B6\u7BA1\u7406</h3><section class="fl-card fl-ink">${line("shelf-folders", icon("folder-tree") + "\u5206\u7C7B\u7BA1\u7406") + line("shelf-settings", icon("sliders-horizontal") + "\u4E66\u67B6\u8BBE\u7F6E") + line("shelf-gallery", icon("images") + "\u5C01\u9762\u56FE\u96C6") + line("storage", icon("stack") + "\u672C\u5730\u5B58\u50A8")}</section>
 <h3>\u9152\u9986\u5DE5\u5177</h3><section class="fl-card">${line("dock", icon("puzzle-piece") + "\u63D2\u4EF6\u6536\u7EB3\u575E") + nativeBtn("api", "API \u8FDE\u63A5", "plug") + nativeBtn("world", "\u4E16\u754C\u4E66", "book-marked") + nativeBtn("preset", "\u9884\u8BBE", "sliders-horizontal") + nativeBtn("extensions", "\u6269\u5C55\u7BA1\u7406", "puzzle-piece")}</section>
 <h3>\u5916\u89C2\u4E0E\u5B89\u5168</h3><section class="fl-card">${line("palette", icon("palette") + "\u8C03\u8272\u76D8") + line("safe", icon("shield-check") + "\u5B89\u5168\u6A21\u5F0F") + line("native:temp", icon("arrow-square-out") + "\u4E34\u65F6\u6536\u8D77\u5230\u539F\u751F\u9152\u9986") + line("native:off", icon("log-out") + "\u5173\u95ED Folio")}</section></div>`;
}
function renderShell(api, shelf) {
  const { page } = api.state;
  const books = api.books().slice().sort((a, b) => b.time - a.time);
  const sidebar = side(api, books);
  if (api.state.reading) return { sidebar, content: readingBar(api, books) };
  const head = page === 1 ? shelf.header() : ib(
    "dark",
    api.settings.themeId === "ink" ? "sun" : "moon",
    "\u5207\u6362\u660E\u6697\u6A21\u5F0F"
  ) + ib("dock", "puzzle-piece", "\u63D2\u4EF6\u6536\u7EB3\u575E");
  const main = [
    () => home(api, books),
    () => shelf.render(),
    () => stats(books),
    () => profile(api)
  ][page]();
  const pins = api.targets().filter((t) => api.settings.pins.includes(t.key));
  return {
    sidebar,
    content: `<div class="fl-stage"><main class="fl-main"><header class="fl-heading fl-between"><h1>${pages[page]}</h1><div class="fl-row">${head}</div></header>
 ${pins.length ? '<div class="fl-pins fl-row fl-scroll">' + pins.map((t) => btn("launch:" + t.key, esc(t.label), "fl-soft")).join("") + "</div>" : ""}
 ${main}</main></div>${links(page, true)}${api.settings.hide ? "" : btn("palette", icon("palette", 26), "fl-float", "\u8C03\u8272\u76D8")}`
  };
}
function showDock(api) {
  const html = api.targets().map((t) => {
    const pinned = api.settings.pins.includes(t.key);
    return `<div class="fl-row">${line("launch:" + t.key, esc(t.label)) + btn("pin:" + t.key, icon("push-pin", 20, pinned), "fl-icon", pinned ? "\u53D6\u6D88\u56FA\u5B9A" : "\u56FA\u5B9A")}</div>`;
  }).join("");
  api.sheet("\u63D2\u4EF6\u6536\u7EB3\u575E", html + line("native:extensions", "\u5168\u90E8\u6269\u5C55"));
}
function showDetails(api, id) {
  const b = api.books().find((b2) => b2.id === id);
  if (!b) return api.close();
  api.sheet(
    b.name,
    `<div class="fl-row fl-detail">${cover(b, "fl-cover")}<div class="fl-grow fl-col"><b>${esc(b.author || "\u4F5C\u8005\u672A\u586B\u5199")}</b><div id="fl-detail-stats" data-fl-id="${esc(id)}">${detailStats(b)}</div>${btn("open:" + id, "\u7EE7\u7EED\u5BF9\u8BDD", "fl-primary")}</div></div>
 <p class="fl-summary">${esc(b.desc?.slice(0, 600))}</p>
 ${line("fav:" + id, icon("star", 21, b.fav) + (b.fav ? "\u53D6\u6D88\u6536\u85CF" : "\u52A0\u5165\u6536\u85CF"))}
 ${line("files:" + id, "\u5207\u6362\u5B58\u6863")}
 ${b.tags.length ? '<p class="fl-muted">\u6807\u7B7E \xB7 ' + b.tags.map(esc).join(" / ") + "</p>" : ""}`
  );
}

// src/views/gestures.js
function gestures(root, host, signal, dispatch) {
  let start, ignoreUntil = 0;
  const bind = (event, fn) => root.addEventListener(event, fn, { signal });
  bind("pointerdown", (event) => {
    const float = event.target.closest(".fl-float");
    if (!float && !event.target.closest(".fl-current")) return;
    start = {
      x: event.clientX,
      y: event.clientY,
      float,
      rect: float?.getBoundingClientRect()
    };
    if (float) float.setPointerCapture(event.pointerId);
  });
  function clamp(a, min, max2) {
    return Math.min(Math.max(a, min), max2);
  }
  bind("pointermove", (e) => {
    if (!start?.float) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (!start.moved && Math.hypot(dx, dy) < 7) return;
    start.moved = true;
    host.style.setProperty(
      "--fl-left",
      clamp(start.rect.left + dx, 4, innerWidth - 60) + "px"
    );
    host.style.setProperty(
      "--fl-top",
      clamp(start.rect.top + dy, 4, innerHeight - 60) + "px"
    );
  });
  bind("pointerup", (e) => {
    if (!start) return;
    const dx = e.clientX - start.x;
    if (!start.float && Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(e.clientY - start.y)) {
      start.moved = true;
      dispatch(dx > 0 ? "slide:-1" : "slide:1");
    }
    if (start.moved) ignoreUntil = Date.now() + 180;
    start = null;
  });
  bind("pointercancel", () => {
    start = null;
  });
  window.addEventListener(
    "resize",
    () => {
      host.style.removeProperty("--fl-left");
      host.style.removeProperty("--fl-top");
    },
    { signal }
  );
  return () => Date.now() < ignoreUntil;
}

// src/views/controller.js
function controller(services) {
  const { root, host, bridge, settings: settings2, save, covers, db, notify: notify2, signal } = services;
  const scroll = root.querySelector(".fl-body");
  const stage = root.querySelector("#fl-app");
  stage.innerHTML = '<aside class="fl-side fl-col"></aside><div id="fl-content"></div>';
  const side2 = stage.querySelector(".fl-side");
  const content = stage.querySelector("#fl-content");
  let lastSide, lastBar;
  const modal = root.querySelector("#fl-modal");
  const store = createStore(draw), { state } = store;
  const refreshCovers = () => covers.observe(root);
  let files = [], fileId, sequence = 0;
  function close() {
    sequence++;
    if (modal.childElementCount) {
      modal.replaceChildren();
      refreshCovers();
    }
  }
  function sheet(title, body) {
    if (signal.aborted) return;
    showSheet(root, title, body);
    refreshCovers();
  }
  function suspend() {
    close();
    state.active = false;
    host.dataset.flView = "native";
    scroll.hidden = true;
    root.querySelector("#fl-return").hidden = false;
    services.stageMode(false, false, false);
  }
  function resume() {
    if (signal.aborted) return;
    scroll.hidden = false;
    root.querySelector("#fl-return").hidden = true;
    state.active = true;
    bridge.refreshCounts();
    draw();
  }
  async function open(id, file) {
    if (state.opening) return;
    if (!document.querySelector("#sheld #chat") || !document.querySelector("#sheld #send_form"))
      throw Error("\u5F53\u524D\u9152\u9986\u5C1A\u672A\u52A0\u8F7D\u804A\u5929\u533A");
    const prev = services.context();
    const newChat = !state.hasOpened || prev.characters?.[prev.characterId]?.avatar !== id || file && prev.chatId !== file;
    state.opening = true;
    try {
      await bridge.open(id, file);
      if (signal.aborted || !state.active) return;
      close();
      state.reading = true;
      state.hasOpened = true;
      draw();
      if (newChat)
        requestAnimationFrame(() => {
          if (!signal.aborted && state.active && state.reading) {
            const chat = document.getElementById("chat");
            if (chat) chat.scrollTop = chat.scrollHeight;
          }
        });
    } finally {
      state.opening = false;
    }
  }
  function native(key) {
    if (key === "temp") return suspend();
    if (key === "off") return services.stop();
    const run = nativeTarget(key);
    suspend();
    run();
  }
  const api = {
    ...services,
    scroll,
    state,
    save,
    books: () => bridge.books(),
    folders: services.folders,
    open,
    native,
    details: (id) => showDetails(api, id),
    favorite: async (id, wanted) => {
      await bridge.favorite(id, wanted);
      store.changed();
    },
    files: (id) => bridge.files(id),
    sheet,
    close,
    draw,
    refreshCovers,
    targets: dockTargets
  };
  const shelf = createShelf(api);
  function draw() {
    if (signal.aborted || !state.active) return;
    const focus = root.activeElement;
    const cursor = focus?.id === "fl-shelf-query" ? [focus.selectionStart, focus.selectionEnd] : null;
    const top = scroll.scrollTop;
    const dark = settings2.themeId === "ink";
    host.dataset.flDark = +dark;
    host.dataset.flView = state.reading ? "reading" : "folio";
    services.stageMode(true, state.reading, dark);
    if (settings2.accent && /^#[0-9a-f]{6}$/i.test(settings2.accent))
      host.style.setProperty("--fl-accent", settings2.accent);
    else host.style.removeProperty("--fl-accent");
    const details = root.getElementById("fl-detail-stats");
    if (details) {
      const card = api.books().find((b) => b.id === details.dataset.flId);
      if (card) details.innerHTML = detailStats(card);
    }
    const shell = renderShell(api, shelf);
    if (lastSide !== shell.sidebar) {
      const top2 = side2.querySelector(".fl-scroll")?.scrollTop || 0;
      side2.innerHTML = lastSide = shell.sidebar;
      side2.querySelector(".fl-scroll").scrollTop = top2;
    }
    if (!state.reading || lastBar !== shell.content)
      content.innerHTML = shell.content;
    lastBar = state.reading ? shell.content : void 0;
    shelf.afterRender();
    scroll.scrollTop = top;
    if (cursor) {
      const q = root.getElementById("fl-shelf-query");
      q?.focus({ preventScroll: true });
      q?.setSelectionRange(...cursor);
    }
    refreshCovers();
  }
  function palette() {
    sheet(
      "\u8C03\u8272\u76D8",
      `<div class="fl-colors fl-between">${["#2f74b5", "#397361", "#875636", "#9d5973", "#72609a", "#455363"].map((c) => btn("color:" + c, c === settings2.accent ? icon("check", 18) : "", "", c).replace("<button ", '<button style="background:' + c + '" ')).join("")}</div>` + line(
        "dark",
        icon("moon") + "\u6DF1\u8272\u6A21\u5F0F",
        icon(settings2.themeId === "ink" ? "toggle-right" : "toggle-left", 28)
      ) + line("hide", settings2.hide ? "\u663E\u793A\u60AC\u6D6E\u8C03\u8272\u76D8" : "\u9690\u85CF\u60AC\u6D6E\u8C03\u8272\u76D8") + line("dock", icon("puzzle-piece") + "\u63D2\u4EF6\u6536\u7EB3\u575E") + line("native:temp", icon("arrow-square-out") + "\u4E34\u65F6\u6536\u8D77\u5230\u539F\u751F\u9152\u9986") + line("native:off", icon("log-out") + "\u5173\u95ED Folio")
    );
  }
  async function dispatch(action, el) {
    const [name, ...rest] = action.split(":"), v = rest.join(":");
    if (name.startsWith("shelf-")) return shelf.action(name, v, el);
    if (name === "read") return readAction(api, v);
    if (name === "close") return close();
    if (name === "go") {
      close();
      if (state.reading) bridge.refreshCounts();
      state.reading = false;
      state.page = Number(v);
      scroll.scrollTop = 0;
      return draw();
    }
    if (name === "quick") return store.set({ quick: v === "1" });
    if (name === "quickFav")
      return sheet(
        "\u6536\u85CF\u89D2\u8272",
        api.books().filter((b) => b.fav).map((b) => line("details:" + b.id, esc(b.name))).join("") || "<p>\u6682\u672A\u6536\u85CF\u89D2\u8272</p>"
      );
    if (name === "resume") return resume();
    if (name === "slide") {
      const n = Math.min(5, api.books().length);
      if (n) store.set({ slide: (state.slide + Number(v) + n) % n });
      return;
    }
    if (name === "native") return native(v);
    if (name === "open") return open(v);
    if (name === "details") return api.details(v);
    if (name === "fav") {
      if (el.disabled) return;
      el.disabled = true;
      try {
        await api.favorite(v, !api.books().find((x2) => x2.id === v).fav);
        if (el.isConnected) api.details(v);
      } finally {
        el.disabled = false;
      }
      return;
    }
    if (name === "files") {
      const n = ++sequence;
      fileId = v;
      files = await api.files(v);
      if (n === sequence)
        sheet(
          "\u5207\u6362\u5B58\u6863",
          files.map((f, i2) => line("file:" + i2, esc(f))).join("") || "<p>\u6682\u65E0\u5176\u4ED6\u5B58\u6863</p>"
        );
      return;
    }
    if (name === "file") return open(fileId, files[Number(v)]);
    if (name === "dock") return showDock(api);
    if (name === "launch") {
      const item = dockTargets().find((x2) => x2.key === v);
      if (!item) return showDock(api);
      suspend();
      item.run();
      return;
    }
    if (name === "pin") {
      if (settings2.pins.includes(v))
        settings2.pins = settings2.pins.filter((x2) => x2 !== v);
      else if (settings2.pins.length < 8) settings2.pins.push(v);
      else throw Error("\u6700\u591A\u56FA\u5B9A 8 \u4E2A\u5165\u53E3");
      save();
      draw();
      return showDock(api);
    }
    if (name === "palette") return palette();
    if (["dark", "color", "hide"].includes(name)) {
      if (name === "dark") {
        settings2.themeId = settings2.themeId === "ink" ? "paper" : "ink";
        delete settings2.accent;
      }
      if (name === "color") settings2.accent = v;
      if (name === "hide") settings2.hide = !settings2.hide;
      save();
      draw();
      if (modal.childElementCount) palette();
      return;
    }
    if (name === "safe") {
      const url = new URL(location.href);
      url.searchParams.set("fl_safe", "1");
      return sheet(
        "\u5B89\u5168\u6A21\u5F0F",
        `<p>\u4E0B\u6B21\u4EE5\u6B64\u5730\u5740\u8FDB\u5165\u5C06\u8DF3\u8FC7 Folio\u3002\u5220\u9664 fl_safe \u53C2\u6570\u540E\u6062\u590D\u3002</p><a class="fl-safe" href="${esc(url.href)}">\u4EE5\u539F\u751F\u6A21\u5F0F\u91CD\u65B0\u52A0\u8F7D</a>`
      );
    }
    if (name === "storage") {
      const estimate = await navigator.storage?.estimate?.();
      return sheet(
        "\u672C\u5730\u5B58\u50A8",
        `<p>\u5F53\u524D\u7AD9\u70B9\u7528\u91CF \xB7 ${estimate?.usage != null ? (estimate.usage / 1048576).toFixed(1) + " MB" : "\u6D4F\u89C8\u5668\u672A\u63D0\u4F9B"}</p>` + line("orphans", "\u6E05\u7406\u65E0\u5F15\u7528\u7D20\u6750") + line(
          "saver",
          settings2.saveData ? "\u5173\u95ED\u7701\u6D41\u91CF\u6A21\u5F0F" : "\u5F00\u542F\u7701\u6D41\u91CF\u6A21\u5F0F"
        )
      );
    }
    if (name === "orphans") {
      const n = await db.cleanOrphans();
      close();
      notify2("\u5DF2\u6E05\u7406 " + n + " \u4EFD\u65E0\u5F15\u7528\u7D20\u6750");
      return;
    }
    if (name === "saver") {
      settings2.saveData = !settings2.saveData;
      save();
      close();
    }
  }
  const report = (error) => {
    if (!signal.aborted) notify2(error?.message || String(error));
  };
  const suppress = gestures(root, host, signal, dispatch);
  root.addEventListener(
    "click",
    (e) => {
      if (suppress()) {
        e.preventDefault();
        return;
      }
      if (e.target.matches(".fl-overlay")) return close();
      const el = e.target.closest("[data-act]");
      if (el) dispatch(el.dataset.act, el).catch(report);
    },
    { signal }
  );
  const input = (e) => {
    const el = e.target;
    if (el.id === "fl-quick-filter") {
      if (e.type === "input") filterQuick(api, el.value);
      return;
    }
    if (!el.hasAttribute("data-fl-shelf")) return;
    if (el.matches("select,[type=file],[type=checkbox]") !== (e.type === "change"))
      return;
    Promise.resolve().then(() => shelf.input(el)).catch(report);
  };
  for (const event of ["input", "change"])
    root.addEventListener(event, input, { signal });
  root.addEventListener(
    "keydown",
    (e) => {
      e.stopPropagation();
      if (e.key === "Escape") {
        if (modal.childElementCount) close();
        else if (state.reading) dispatch("go:1").catch(report);
        else if (state.active) suspend();
      }
    },
    { signal }
  );
  signal.addEventListener(
    "abort",
    () => {
      shelf.destroy();
      store.destroy();
    },
    { once: true }
  );
  return { resume, changed: () => store.changed(), state, draw };
}

// src/extension.js
var safe = new URLSearchParams(location.search).get("fl_safe") === "1";
var session;
function notify(text) {
  const el = session?.root?.getElementById("fl-notice");
  if (!el || !session?.ui?.state.active) {
    if (window.toastr) window.toastr.info(esc(text), "Folio");
    else console.info("[Folio]", text);
    return;
  }
  clearTimeout(session.timer);
  el.textContent = text;
  el.hidden = false;
  session.timer = setTimeout(() => el.hidden = true, 3900);
}
function setEnabled(enabled2) {
  const { settings: settings2, save } = settingsFor(context());
  settings2.enabled = enabled2;
  try {
    save();
  } catch (error) {
    notify(error.message);
  }
  if (enabled2) activate(true);
  else teardown();
}
function updateSwitch(enabled2) {
  enableSwitch(enabled2, setEnabled);
}
function mount(host, root) {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = new URL("./style.css", import.meta.url).href;
  const ready = new Promise((resolve, reject) => {
    link.onload = resolve;
    link.onerror = () => reject(Error("\u6837\u5F0F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6269\u5C55\u6587\u4EF6"));
  });
  root.innerHTML = icons_phosphor_default + `<div class="fl-body" hidden><div id="fl-app"></div><div id="fl-modal"></div><div id="fl-notice" role="status" hidden></div></div><button type="button" id="fl-return" hidden title="\u56DE\u5230 Folio" data-act="resume">${icon("books", 22)}</button>`;
  root.prepend(link);
  host.dataset.flActive = "1";
  host.dataset.flView = "native";
  document.body.append(host);
  return ready;
}
function startUI(s) {
  const { host, root, settings: settings2, save, db, folders, signal } = s;
  const bridge = s.bridge = createBridge({
    context,
    db,
    notify,
    clickFavorite,
    refreshFavorites,
    rememberCharacter,
    excludeGreeting: () => !!settings2.shelf?.excludeGreeting,
    onChange: () => s.ui?.changed(),
    isVisible: () => !document.hidden && !!s.ui?.state.active
  });
  const covers = s.covers = createCovers({
    db,
    notify,
    saveData: () => settings2.saveData ?? navigator.connection?.saveData
  });
  document.addEventListener(
    "click",
    (e) => {
      const star = e.target.closest?.("#favorite_button");
      if (!star) return;
      const c = context();
      if (c.menuType !== "create" && document.querySelector("#avatar_url_pole")?.value === c.characters[c.characterId]?.avatar)
        bridge.nativeFavorite(star.classList.contains("fav_on"));
    },
    { signal }
  );
  s.ui = controller({
    context,
    bridge,
    db,
    folders,
    host,
    root,
    settings: settings2,
    save,
    covers,
    signal,
    notify,
    stop: () => setEnabled(false),
    stageMode: installStage(signal, stage_default)
  });
  s.ui.resume();
  Promise.resolve(bridge.start()).catch((err2) => notify(err2.message));
}
async function setup(s) {
  if (s.signal.aborted || s.started) return;
  s.started = true;
  const { settings: settings2, save } = settingsFor(context());
  updateSwitch(settings2.enabled);
  if (!settings2.enabled) {
    teardown();
    return;
  }
  Object.assign(s, { settings: settings2, save });
  const host = s.host = document.createElement("fl-app-root");
  host.id = "fl-host";
  const root = s.root = host.attachShadow({ mode: "open" });
  const ready = mount(host, root);
  const [db] = await Promise.all([
    openDB(settings2.scope).then((db2) => {
      if (s.signal.aborted) db2.close();
      else s.db = db2;
      return db2;
    }),
    ready
  ]);
  if (s.signal.aborted) return;
  s.folders = await db.all("folders");
  if (s.signal.aborted) return;
  const matches = conflicts();
  const shells = matches.filter((x2) => !/(?:^|-)Pie-FontManager$/i.test(x2));
  if (shells.length) {
    host.dataset.flView = "folio";
    root.querySelector(".fl-body").hidden = false;
    showSheet(
      root,
      "\u68C0\u6D4B\u5230\u5176\u4ED6\u5E03\u5C40",
      `<p>${esc(shells.join("\u3001"))} \u4E5F\u4F1A\u63A5\u7BA1\u9152\u9986\u5E03\u5C40\u3002\u5EFA\u8BAE\u53EA\u5F00\u542F\u4E00\u79CD\u5E03\u5C40\u3002</p><div class="fl-col fl-period">${btn("cancel", "\u6682\u65F6\u4F7F\u7528\u539F\u751F\u9152\u9986", "fl-primary")}${btn("continue", "\u7EE7\u7EED\u4F7F\u7528 Folio", "fl-soft")}</div>`
    );
    const proceed = await new Promise((resolve) => {
      const clicked = (e) => {
        const a = e.target.closest("[data-act]")?.dataset.act;
        if (a) {
          root.removeEventListener("click", clicked);
          resolve(a === "continue");
        }
      };
      root.addEventListener("click", clicked, { signal: s.signal });
      s.signal.addEventListener("abort", () => resolve(false), { once: true });
    });
    if (!proceed) {
      if (session === s) teardown();
      return;
    }
    root.getElementById("fl-modal").replaceChildren();
  }
  if (s.signal.aborted) return;
  save();
  startUI(s);
  if (matches.some((x2) => /(?:^|-)Pie-FontManager$/i.test(x2)))
    notify("\u5DF2\u4FDD\u7559\u72EC\u7ACB\u7248 Pie-FontManager \u7684\u6392\u7248");
}
function disable() {
  teardown();
  document.getElementById("fl-setting")?.remove();
}
function teardown() {
  if (!session) return;
  const s = session;
  updateSwitch(false);
  s.controller.abort();
  s.unlisten?.();
  clearTimeout(s.timer);
  clearTimeout(s.fallback);
  s.uninstall?.();
  s.bridge?.destroy();
  s.covers?.destroy();
  s.db?.close();
  s.host?.remove();
  session = null;
  delete window.__ST_FOLIO__;
  delete window.__ST_FOLIO_LOADED__;
}
function activate(immediate = false) {
  if (safe || session || window.__ST_FOLIO_LOADED__) return;
  if (!window.SillyTavern?.getContext) return;
  const controller2 = new AbortController();
  const s = session = { controller: controller2, signal: controller2.signal };
  window.__ST_FOLIO_LOADED__ = true;
  window.__ST_FOLIO__ = {
    disable: () => setEnabled(false),
    show: () => s.ui?.resume(),
    version: "0.1.1"
  };
  try {
    const ctx = context();
    if (ctx.extensionSettings?.st_folio?.enabled === false) {
      updateSwitch(false);
      teardown();
      return;
    }
    s.uninstall = installGuards({ context, notify });
    const begin = () => setup(s).catch((err2) => {
      if (session !== s) return;
      console.error("[Folio]", err2);
      teardown();
      notify(err2.message || "\u65E0\u6CD5\u52A0\u8F7D\uFF0C\u5DF2\u9000\u56DE\u539F\u751F\u9152\u9986");
    });
    const ready = ctx.eventTypes?.APP_READY;
    if (immediate !== true && ready && ctx.eventSource?.on) {
      ctx.eventSource.on(ready, begin);
      s.unlisten = () => {
        (ctx.eventSource.removeListener ?? ctx.eventSource.off)?.call(
          ctx.eventSource,
          ready,
          begin
        );
      };
      s.fallback = setTimeout(begin, 6500);
    } else begin();
  } catch (err2) {
    teardown();
    console.error("[Folio]", err2);
  }
}
activate();
export {
  activate,
  disable
};
