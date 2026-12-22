import {
  gunzipSync,
  parseChapters
} from "./chunks/chunk-E4TJTHXO.js";
import {
  countWords,
  extractQuote,
  isCountableMessage,
  purifyText
} from "./chunks/chunk-AWOMSDRJ.js";
import {
  arrow,
  btn,
  cover,
  esc,
  ib,
  icon,
  line,
  showSheet,
  words
} from "./chunks/chunk-5BM6LYPD.js";

// src/styles/stage.css
var stage_default = "/* Only the active session owns these light-DOM rules. */\r\nbody.fl-shell.fl-paper-base {\r\n  background-color: #eef4fb !important;\r\n  --fl-paper: #eef4fb;\r\n  --fl-tint: #ffffffab;\r\n  --fl-rule: #ffffffdc;\r\n  --fl-ink: #203550;\r\n  --fl-quiet: #546985;\r\n  --fl-quote: #286998;\r\n  --fl-sky: #cee2fa;\r\n  --fl-warm: #fff4de;\r\n}\r\nbody.fl-shell.fl-ink-base {\r\n  background-color: #131820 !important;\r\n  --fl-paper: #131820;\r\n  --fl-tint: #202c3cb8;\r\n  --fl-rule: #ffffff20;\r\n  --fl-ink: #e2ebf8;\r\n  --fl-quiet: #adc0da;\r\n  --fl-quote: #93c8f4;\r\n  --fl-sky: #243950;\r\n  --fl-warm: #242a34;\r\n}\r\nbody.fl-shell #top-bar,\r\nbody.fl-shell #top-settings-holder,\r\nbody.fl-shell #sheldheader,\r\nbody.fl-shell:not(.fl-reading) #sheld {\r\n  display: none !important;\r\n}\r\nbody.fl-shell #bg1,\r\nhtml.fl-tt-cover #bg1,\r\nbody.fl-tt-cover #bg1 {\r\n  display: none !important;\r\n  visibility: hidden !important;\r\n}\r\nbody.fl-shell.fl-wb-docked {\r\n  --fl-stage-right: 432px !important;\r\n}\r\nbody.fl-shell.fl-split-active {\r\n  --fl-stage-right: min(44vw, 520px) !important;\r\n}\r\nbody.fl-shell.fl-pure-reading #sheld {\r\n  --fl-stage-top: calc(env(safe-area-inset-top, 0px) + 14px) !important;\r\n  --fl-stage-bottom: calc(env(safe-area-inset-bottom, 0px) + 14px) !important;\r\n}\r\nbody.fl-shell.fl-pure-reading #sheld #form_sheld,\r\nbody.fl-shell.fl-pure-reading .fl-reader-aux {\r\n  display: none !important;\r\n}\r\nbody.fl-shell.fl-reading #chat .mes.fl-mes-dormant {\r\n  content-visibility: auto;\r\n  contain-intrinsic-size: auto 180px;\r\n}\r\nbody.fl-shell.fl-reading {\r\n  background-image:\r\n    radial-gradient(ellipse at 13% 13%, var(--fl-sky), transparent 55%),\r\n    radial-gradient(ellipse at 85% 5%, var(--fl-warm), transparent 42%) !important;\r\n  --fl-stage-left: calc(clamp(232px, 19vw, 284px) + 28px);\r\n  --fl-stage-right: 20px;\r\n  --fl-stage-top: calc(env(safe-area-inset-top, 0px) + 94px);\r\n  --fl-stage-bottom: calc(env(safe-area-inset-bottom, 0px) + 18px);\r\n}\r\nbody.fl-shell.fl-reading #sheld {\r\n  --sheldWidth: min(\r\n    100vw - var(--fl-stage-left) - var(--fl-stage-right),\r\n    930px\r\n  );\r\n  --SmartThemeBodyColor: var(--fl-ink);\r\n  --SmartThemeQuoteColor: var(--fl-quote);\r\n  --SmartThemeEmColor: var(--fl-quiet);\r\n  --SmartThemeUnderlineColor: var(--fl-quote);\r\n  --SmartThemeShadowColor: transparent;\r\n  --SmartThemeBorderColor: var(--fl-rule);\r\n  --SmartThemeBlurTintColor: var(--fl-tint);\r\n  --SmartThemeChatTintColor: transparent;\r\n  --SmartThemeUserMesBlurTintColor: #7dabdc17;\r\n  --SmartThemeBotMesBlurTintColor: transparent;\r\n  position: fixed !important;\r\n  inset: var(--fl-stage-top) var(--fl-stage-right) auto var(--fl-stage-left) !important;\r\n  display: flex !important;\r\n  width: var(--sheldWidth) !important;\r\n  height: calc(\r\n    100dvh - var(--fl-stage-top) - var(--fl-stage-bottom)\r\n  ) !important;\r\n  min-height: 0 !important;\r\n  max-height: none !important;\r\n  max-width: none !important;\r\n  margin: 0 auto !important;\r\n  padding: 0 !important;\r\n  transform: none !important;\r\n  resize: none !important;\r\n  overflow: visible;\r\n  color: var(--fl-ink);\r\n  background: transparent !important;\r\n  border: 0 !important;\r\n  box-shadow: none !important;\r\n  gap: 12px;\r\n}\r\nbody.fl-shell.fl-reading #sheld :is(#chat, #send_form) {\r\n  color: var(--fl-ink);\r\n  border-radius: 23px !important;\r\n  background: var(--fl-tint) !important;\r\n  border: 1px solid var(--fl-rule) !important;\r\n  box-shadow:\r\n    0 4px 22px #18375a0b,\r\n    inset 0 1px var(--fl-rule) !important;\r\n  backdrop-filter: blur(20px) saturate(145%);\r\n  -webkit-backdrop-filter: blur(20px) saturate(145%);\r\n  text-shadow: none;\r\n}\r\nbody.fl-shell.fl-reading #sheld #chat {\r\n  flex: 1 1 auto;\r\n  max-height: none !important;\r\n  min-height: 0;\r\n  padding: 14px clamp(10px, 2.6vw, 36px);\r\n  scrollbar-width: thin;\r\n  overscroll-behavior: contain;\r\n}\r\nbody.fl-shell.fl-reading #sheld #form_sheld {\r\n  flex: none;\r\n  margin: 0;\r\n}\r\nbody.fl-shell.fl-reading #sheld #send_form {\r\n  display: flex;\r\n  align-items: flex-end;\r\n  gap: 6px;\r\n  width: 100%;\r\n  padding: 6px 10px;\r\n  box-sizing: border-box;\r\n}\r\nbody.fl-shell.fl-reading #sheld #send_textarea {\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  color: var(--fl-ink);\r\n  background: transparent;\r\n  max-height: 32dvh;\r\n}\r\nbody.fl-shell.fl-reading #sheld #send_textarea::placeholder {\r\n  color: var(--fl-quiet);\r\n}\r\nbody.fl-shell.fl-reading #sheld #rightSendForm {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  flex: 0 0 auto;\r\n}\r\n.fl-reader-aux {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n  margin-bottom: 6px;\r\n  padding: 0 4px;\r\n}\r\n.fl-aux-tools,\r\n.fl-aux-qr {\r\n  display: flex;\r\n  gap: 6px;\r\n  overflow-x: auto;\r\n  scrollbar-width: none;\r\n}\r\n.fl-aux-chip,\r\n.fl-aux-guide {\r\n  border: 1px solid var(--fl-rule, rgba(255, 255, 255, 0.5));\r\n  background: var(--fl-tint, rgba(255, 255, 255, 0.72));\r\n  color: var(--fl-ink, #203550);\r\n  border-radius: 999px;\r\n  padding: 4px 10px;\r\n  font-size: 12px;\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n}\r\n.fl-aux-guide {\r\n  align-self: flex-start;\r\n  background: rgba(47, 116, 181, 0.16);\r\n  color: #2f74b5;\r\n  font-weight: 600;\r\n}\r\n.fl-sel-menu {\r\n  position: fixed;\r\n  z-index: 1000005;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 2px;\r\n  padding: 5px 6px;\r\n  border-radius: 999px;\r\n  background: rgba(18, 25, 36, 0.9);\r\n  border: 1px solid rgba(255, 255, 255, 0.22);\r\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);\r\n  backdrop-filter: blur(14px);\r\n  -webkit-backdrop-filter: blur(14px);\r\n}\r\n.fl-sel-menu[hidden] {\r\n  display: none;\r\n}\r\n.fl-sel-menu button {\r\n  background: transparent;\r\n  border: 0;\r\n  color: #f3f7fc;\r\n  font-size: 12px;\r\n  padding: 5px 10px;\r\n  border-radius: 999px;\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n}\r\n.fl-sel-menu button:hover {\r\n  background: rgba(255, 255, 255, 0.16);\r\n}\r\n.fl-second-pane {\r\n  position: fixed;\r\n  top: calc(env(safe-area-inset-top, 0px) + 74px);\r\n  right: 16px;\r\n  bottom: calc(env(safe-area-inset-bottom, 0px) + 16px);\r\n  width: min(41vw, 490px);\r\n  z-index: 999990;\r\n  display: flex;\r\n  flex-direction: column;\r\n  border-radius: 22px;\r\n  border: 1px solid var(--fl-rule, rgba(255, 255, 255, 0.65));\r\n  background: var(--fl-tint, rgba(255, 255, 255, 0.84));\r\n  color: var(--fl-ink, #203550);\r\n  backdrop-filter: blur(var(--fl-blur, 18px));\r\n  -webkit-backdrop-filter: blur(var(--fl-blur, 18px));\r\n  padding: 14px;\r\n  gap: 10px;\r\n  box-sizing: border-box;\r\n}\r\n.fl-pane-body {\r\n  flex: 1 1 auto;\r\n  overflow: auto;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n}\r\n.fl-pane-quote,\r\n.fl-pane-task {\r\n  font-size: 13px;\r\n  line-height: 1.6;\r\n  padding: 10px;\r\n  border-radius: 12px;\r\n  background: rgba(127, 155, 190, 0.12);\r\n}\r\n.fl-pane-warn {\r\n  display: block;\r\n  font-size: 11px;\r\n  opacity: 0.72;\r\n  margin-bottom: 6px;\r\n}\r\n.fl-pane-foot input {\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  font-size: 14px;\r\n  padding: 7px 10px;\r\n  border-radius: 10px;\r\n  border: 1px solid rgba(127, 155, 190, 0.35);\r\n  background: rgba(255, 255, 255, 0.4);\r\n  color: inherit;\r\n}\r\n@media (max-width: 1023px) {\r\n  body.fl-shell.fl-reading {\r\n    --fl-stage-left: max(10px, env(safe-area-inset-left));\r\n    --fl-stage-right: max(10px, env(safe-area-inset-right));\r\n    --fl-stage-top: calc(env(safe-area-inset-top, 0px) + 73px);\r\n    --fl-stage-bottom: calc(env(safe-area-inset-bottom, 0px) + 10px);\r\n  }\r\n  body.fl-shell.fl-reading #sheld #send_textarea {\r\n    font-size: 16px;\r\n  }\r\n  body.fl-shell.fl-reading #sheld {\r\n    gap: 8px;\r\n  }\r\n  body.fl-shell.fl-reading #sheld #chat {\r\n    padding: 8px 4px;\r\n  }\r\n  body.fl-shell.fl-reading #sheld #send_form {\r\n    padding: 4px 6px;\r\n  }\r\n}\r\n";

// src/adapters/stage.js
function installStage(signal, css) {
  const style = document.createElement("style");
  style.id = "fl-stage-style";
  style.textContent = css;
  document.head.append(style);
  const body = document.body;
  const html = document.documentElement;
  const tauri = Boolean(
    window.__TAURI_RUNNING__ || window.__TAURI_INTERNALS__ || window.__TAURI__
  );
  const prevHtmlBg = html?.style?.backgroundColor ?? "";
  const prevBodyBg = body?.style?.backgroundColor ?? "";
  const themeMeta = document.querySelector?.('meta[name="theme-color"]');
  const prevThemeColor = themeMeta?.getAttribute?.("content") ?? null;
  let last = "";
  let backdrop;
  function applyTauriBackdrop(active2, dark, surfaceHex) {
    html?.classList?.toggle("fl-tt-cover", active2);
    body.classList.toggle("fl-tt-cover", active2);
    if (active2) {
      const bg = surfaceHex || (dark ? "#131820" : "#eef4fb");
      if (html?.style) html.style.backgroundColor = bg;
      if (body?.style) body.style.backgroundColor = bg;
      themeMeta?.setAttribute?.("content", bg);
    } else {
      if (html?.style) html.style.backgroundColor = prevHtmlBg;
      if (body?.style) body.style.backgroundColor = prevBodyBg;
      if (themeMeta && prevThemeColor != null) {
        themeMeta.setAttribute("content", prevThemeColor);
      }
    }
    backdrop ??= import("/scripts/window-backdrop.js");
    backdrop.then((module) => module.applyWindowBackdrop?.()).catch(() => {
    });
  }
  function render(active2, reading, dark, surfaceHex = "") {
    const next = active2 ? dark ? "fl-ink-base" : "fl-paper-base" : "";
    const stateKey = `${next}|${surfaceHex}`;
    body.classList.toggle("fl-shell", active2);
    body.classList.toggle("fl-reading", active2 && reading);
    if (stateKey === last) return;
    last = stateKey;
    body.classList.toggle("fl-ink-base", next === "fl-ink-base");
    body.classList.toggle("fl-paper-base", next === "fl-paper-base");
    if (tauri) applyTauriBackdrop(active2, dark, surfaceHex);
  }
  signal.addEventListener(
    "abort",
    () => {
      render(false, false, false);
      html?.classList?.toggle?.("fl-tt-cover", false);
      body.classList.toggle("fl-tt-cover", false);
      body.classList.toggle("fl-pure-reading", false);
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
var icons_phosphor_default = '<svg xmlns="http://www.w3.org/2000/svg" id="fl-sprite" width="0" height="0" style="position:absolute" aria-hidden="true"><!--MIT License\r\n\r\nCopyright (c) 2023 Phosphor Icons\r\n\r\nPermission is hereby granted, free of charge, to any person obtaining a copy\r\nof this software and associated documentation files (the "Software"), to deal\r\nin the Software without restriction, including without limitation the rights\r\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\r\ncopies of the Software, and to permit persons to whom the Software is\r\nfurnished to do so, subject to the following conditions:\r\n\r\nThe above copyright notice and this permission notice shall be included in all\r\ncopies or substantial portions of the Software.\r\n\r\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\r\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\r\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\r\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\r\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\r\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\r\nSOFTWARE.\r\n--><symbol id="fl-i-house" viewBox="0 0 256 256" fill="currentColor"><path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/></symbol><symbol id="fl-i-house-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,120v96a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V164a4,4,0,0,0-4-4H108a4,4,0,0,0-4,4v52a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V120a16,16,0,0,1,4.69-11.31l80-80a16,16,0,0,1,22.62,0l80,80A16,16,0,0,1,224,120Z"/></symbol><symbol id="fl-i-library" viewBox="0 0 256 256" fill="currentColor"><path d="M231.65,194.55,198.46,36.75a16,16,0,0,0-19-12.39L132.65,34.42a16.08,16.08,0,0,0-12.3,19l33.19,157.8A16,16,0,0,0,169.16,224a16.25,16.25,0,0,0,3.38-.36l46.81-10.06A16.09,16.09,0,0,0,231.65,194.55ZM136,50.15c0-.06,0-.09,0-.09l46.8-10,3.33,15.87L139.33,66Zm6.62,31.47,46.82-10.05,3.34,15.9L146,97.53Zm6.64,31.57,46.82-10.06,13.3,63.24-46.82,10.06ZM216,197.94l-46.8,10-3.33-15.87L212.67,182,216,197.85C216,197.91,216,197.94,216,197.94ZM104,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32ZM56,48h48V64H56Zm0,32h48v96H56Zm48,128H56V192h48v16Z"/></symbol><symbol id="fl-i-library-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M231.65,194.55,198.46,36.75a16,16,0,0,0-19-12.39L132.65,34.42a16.08,16.08,0,0,0-12.3,19l33.19,157.8A16,16,0,0,0,169.16,224a16.25,16.25,0,0,0,3.38-.36l46.81-10.06A16.09,16.09,0,0,0,231.65,194.55ZM136,50.15c0-.06,0-.09,0-.09l46.8-10,3.33,15.87L139.33,66Zm10,47.38-3.35-15.9,46.82-10.06,3.34,15.9Zm70,100.41-46.8,10-3.33-15.87L212.67,182,216,197.85C216,197.91,216,197.94,216,197.94ZM104,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32ZM56,48h48V64H56Zm48,160H56V192h48v16Z"/></symbol><symbol id="fl-i-chart-column" viewBox="0 0 256 256" fill="currentColor"><path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/></symbol><symbol id="fl-i-chart-column-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1,0-16h8V136a8,8,0,0,1,8-8H72a8,8,0,0,1,8,8v64H96V88a8,8,0,0,1,8-8h32a8,8,0,0,1,8,8V200h16V40a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8V200h8A8,8,0,0,1,232,208Z"/></symbol><symbol id="fl-i-user-round" viewBox="0 0 256 256" fill="currentColor"><path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z"/></symbol><symbol id="fl-i-user-round-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M230.93,220a8,8,0,0,1-6.93,4H32a8,8,0,0,1-6.92-12c15.23-26.33,38.7-45.21,66.09-54.16a72,72,0,1,1,73.66,0c27.39,8.95,50.86,27.83,66.09,54.16A8,8,0,0,1,230.93,220Z"/></symbol><symbol id="fl-i-layout-grid" viewBox="0 0 256 256" fill="currentColor"><path d="M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z"/></symbol><symbol id="fl-i-layout-grid-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z"/></symbol><symbol id="fl-i-panels-top-left" viewBox="0 0 256 256" fill="currentColor"><path d="M104,32H64A16,16,0,0,0,48,48V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32Zm0,176H64V48h40ZM192,32H152a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,192,32Zm0,176H152V48h40Z"/></symbol><symbol id="fl-i-panels-top-left-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M120,48V208a16,16,0,0,1-16,16H64a16,16,0,0,1-16-16V48A16,16,0,0,1,64,32h40A16,16,0,0,1,120,48Zm72-16H152a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,192,32Z"/></symbol><symbol id="fl-i-list" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></symbol><symbol id="fl-i-list-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM192,184H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Z"/></symbol><symbol id="fl-i-library-big" viewBox="0 0 256 256" fill="currentColor"><path d="M231.65,194.55,198.46,36.75a16,16,0,0,0-19-12.39L132.65,34.42a16.08,16.08,0,0,0-12.3,19l33.19,157.8A16,16,0,0,0,169.16,224a16.25,16.25,0,0,0,3.38-.36l46.81-10.06A16.09,16.09,0,0,0,231.65,194.55ZM136,50.15c0-.06,0-.09,0-.09l46.8-10,3.33,15.87L139.33,66Zm6.62,31.47,46.82-10.05,3.34,15.9L146,97.53Zm6.64,31.57,46.82-10.06,13.3,63.24-46.82,10.06ZM216,197.94l-46.8,10-3.33-15.87L212.67,182,216,197.85C216,197.91,216,197.94,216,197.94ZM104,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32ZM56,48h48V64H56Zm0,32h48v96H56Zm48,128H56V192h48v16Z"/></symbol><symbol id="fl-i-library-big-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M231.65,194.55,198.46,36.75a16,16,0,0,0-19-12.39L132.65,34.42a16.08,16.08,0,0,0-12.3,19l33.19,157.8A16,16,0,0,0,169.16,224a16.25,16.25,0,0,0,3.38-.36l46.81-10.06A16.09,16.09,0,0,0,231.65,194.55ZM136,50.15c0-.06,0-.09,0-.09l46.8-10,3.33,15.87L139.33,66Zm10,47.38-3.35-15.9,46.82-10.06,3.34,15.9Zm70,100.41-46.8,10-3.33-15.87L212.67,182,216,197.85C216,197.91,216,197.94,216,197.94ZM104,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32ZM56,48h48V64H56Zm48,160H56V192h48v16Z"/></symbol><symbol id="fl-i-chevron-right" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></symbol><symbol id="fl-i-chevron-right-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z"/></symbol><symbol id="fl-i-toggle-right" viewBox="0 0 256 256" fill="currentColor"><path d="M176,56H80a72,72,0,0,0,0,144h96a72,72,0,0,0,0-144Zm0,128H80A56,56,0,0,1,80,72h96a56,56,0,0,1,0,112Zm0-96a40,40,0,1,0,40,40A40,40,0,0,0,176,88Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,176,152Z"/></symbol><symbol id="fl-i-toggle-right-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M176,56H80a72,72,0,0,0,0,144h96a72,72,0,0,0,0-144Zm0,112a40,40,0,1,1,40-40A40,40,0,0,1,176,168Z"/></symbol><symbol id="fl-i-toggle-left" viewBox="0 0 256 256" fill="currentColor"><path d="M176,56H80a72,72,0,0,0,0,144h96a72,72,0,0,0,0-144Zm0,128H80A56,56,0,0,1,80,72h96a56,56,0,0,1,0,112ZM80,88a40,40,0,1,0,40,40A40,40,0,0,0,80,88Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,80,152Z"/></symbol><symbol id="fl-i-toggle-left-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M176,56H80a72,72,0,0,0,0,144h96a72,72,0,0,0,0-144ZM80,168a40,40,0,1,1,40-40A40,40,0,0,1,80,168Z"/></symbol><symbol id="fl-i-book-open" viewBox="0 0 256 256" fill="currentColor"><path d="M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"/></symbol><symbol id="fl-i-book-open-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M240,56V200a8,8,0,0,1-8,8H160a24,24,0,0,0-24,23.94,7.9,7.9,0,0,1-5.12,7.55A8,8,0,0,1,120,232a24,24,0,0,0-24-24H24a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H88a32,32,0,0,1,32,32v87.73a8.17,8.17,0,0,0,7.47,8.25,8,8,0,0,0,8.53-8V80a32,32,0,0,1,32-32h64A8,8,0,0,1,240,56Z"/></symbol><symbol id="fl-i-settings" viewBox="0 0 256 256" fill="currentColor"><path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/></symbol><symbol id="fl-i-settings-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M237.94,107.21a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A111.92,111.92,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.63a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z"/></symbol><symbol id="fl-i-search" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/></symbol><symbol id="fl-i-search-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M168,112a56,56,0,1,1-56-56A56,56,0,0,1,168,112Zm61.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88,88,0,1,1,11.32-11.31l50.06,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z"/></symbol><symbol id="fl-i-sun" viewBox="0 0 256 256" fill="currentColor"><path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/></symbol><symbol id="fl-i-sun-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/></symbol><symbol id="fl-i-moon" viewBox="0 0 256 256" fill="currentColor"><path d="M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"/></symbol><symbol id="fl-i-moon-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z"/></symbol><symbol id="fl-i-arrow-left" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></symbol><symbol id="fl-i-arrow-left-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H120v64a8,8,0,0,1-13.66,5.66l-72-72a8,8,0,0,1,0-11.32l72-72A8,8,0,0,1,120,56v64h96A8,8,0,0,1,224,128Z"/></symbol><symbol id="fl-i-circle-ellipsis" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></symbol><symbol id="fl-i-circle-ellipsis-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V96A16,16,0,0,0,224,80ZM60,140a12,12,0,1,1,12-12A12,12,0,0,1,60,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,128,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,196,140Z"/></symbol><symbol id="fl-i-palette" viewBox="0 0 256 256" fill="currentColor"><path d="M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89Zm13,93.71A15.89,15.89,0,0,1,198.21,160H152a32,32,0,0,0-32,32,16,16,0,0,1-21.31,15.07C62.49,194.3,40,164,40,128a88,88,0,0,1,87.09-88h.9a88.35,88.35,0,0,1,88,87.25A88.86,88.86,0,0,1,213.81,147.6ZM140,76a12,12,0,1,1-12-12A12,12,0,0,1,140,76ZM96,100A12,12,0,1,1,84,88,12,12,0,0,1,96,100Zm0,56a12,12,0,1,1-12-12A12,12,0,0,1,96,156Zm88-56a12,12,0,1,1-12-12A12,12,0,0,1,184,100Z"/></symbol><symbol id="fl-i-palette-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89ZM84,168a12,12,0,1,1,12-12A12,12,0,0,1,84,168Zm0-56a12,12,0,1,1,12-12A12,12,0,0,1,84,112Zm44-24a12,12,0,1,1,12-12A12,12,0,0,1,128,88Zm44,24a12,12,0,1,1,12-12A12,12,0,0,1,172,112Z"/></symbol><symbol id="fl-i-stack" viewBox="0 0 256 256" fill="currentColor"><path d="M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z"/></symbol><symbol id="fl-i-stack-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M220,169.09l-92,53.65L36,169.09A8,8,0,0,0,28,182.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,169.09Z"/><path d="M220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09Z"/><path d="M28,86.91l96,56a8,8,0,0,0,8.06,0l96-56a8,8,0,0,0,0-13.82l-96-56a8,8,0,0,0-8.06,0l-96,56a8,8,0,0,0,0,13.82Z"/></symbol><symbol id="fl-i-clock" viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z"/></symbol><symbol id="fl-i-clock-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z"/></symbol><symbol id="fl-i-hourglass" viewBox="0 0 256 256" fill="currentColor"><path d="M200,75.64V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V76a16.07,16.07,0,0,0,6.4,12.8L114.67,128,62.4,167.2A16.07,16.07,0,0,0,56,180v36a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V180.36a16.09,16.09,0,0,0-6.35-12.77L141.27,128l52.38-39.6A16.05,16.05,0,0,0,200,75.64ZM184,216H72V180l56-42,56,42.35Zm0-140.36L128,118,72,76V40H184Z"/></symbol><symbol id="fl-i-hourglass-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M200,75.64V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V76a16.08,16.08,0,0,0,6.41,12.8L114.67,128,62.4,167.2A16.07,16.07,0,0,0,56,180v36a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V180.36a16,16,0,0,0-6.36-12.77L141.26,128l52.38-39.59A16.05,16.05,0,0,0,200,75.64Z"/></symbol><symbol id="fl-i-calendar-check" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-38.34-85.66a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L116,164.69l42.34-42.35A8,8,0,0,1,169.66,122.34Z"/></symbol><symbol id="fl-i-calendar-check-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM169.66,133.66l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L116,164.69l42.34-42.35a8,8,0,0,1,11.32,11.32ZM48,80V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80Z"/></symbol><symbol id="fl-i-pen-nib" viewBox="0 0 256 256" fill="currentColor"><path d="M248,92.68a15.86,15.86,0,0,0-4.69-11.31L174.63,12.68a16,16,0,0,0-22.63,0L123.57,41.11l-58,21.77A16.06,16.06,0,0,0,55.35,75.23L32.11,214.68A8,8,0,0,0,40,224a8.4,8.4,0,0,0,1.32-.11l139.44-23.24a16,16,0,0,0,12.35-10.17l21.77-58L243.31,104A15.87,15.87,0,0,0,248,92.68Zm-69.87,92.19L63.32,204l47.37-47.37a28,28,0,1,0-11.32-11.32L52,192.7,71.13,77.86,126,57.29,198.7,130ZM112,132a12,12,0,1,1,12,12A12,12,0,0,1,112,132Zm96-15.32L139.31,48l24-24L232,92.68Z"/></symbol><symbol id="fl-i-pen-nib-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M243.31,81.36,174.63,12.68a16,16,0,0,0-22.63,0L123.56,41.12l-58,21.76A16,16,0,0,0,55.36,75.23L34.59,199.83a4,4,0,0,0,6.77,3.49l57-57a23.85,23.85,0,0,1-2.29-12.08,24,24,0,1,1,13.6,23.4l-57,57a4,4,0,0,0,3.49,6.77l124.61-20.77a16,16,0,0,0,12.35-10.16l21.77-58.07L243.31,104a16,16,0,0,0,0-22.63ZM208,116.68,139.32,48l24-24L232,92.68Z"/></symbol><symbol id="fl-i-chevron-left" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></symbol><symbol id="fl-i-chevron-left-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M168,48V208a8,8,0,0,1-13.66,5.66l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,168,48Z"/></symbol><symbol id="fl-i-arrow-right" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></symbol><symbol id="fl-i-arrow-right-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72A8,8,0,0,1,136,200V136H40a8,8,0,0,1,0-16h96V56a8,8,0,0,1,13.66-5.66l72,72A8,8,0,0,1,221.66,133.66Z"/></symbol><symbol id="fl-i-book-bookmark" viewBox="0 0 256 256" fill="currentColor"><path d="M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24ZM120,40h48v72L148.79,97.6a8,8,0,0,0-9.6,0L120,112Zm80,144H72a31.82,31.82,0,0,0-16,4.29V56A16,16,0,0,1,72,40h32v88a8,8,0,0,0,12.8,6.4L144,114l27.21,20.4A8,8,0,0,0,176,136a8,8,0,0,0,8-8V40h16Z"/></symbol><symbol id="fl-i-book-bookmark-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24Zm-24,96-25.61-19.2a4,4,0,0,0-4.8,0L128,120V40h56Z"/></symbol><symbol id="fl-i-cat" viewBox="0 0 256 256" fill="currentColor"><path d="M96,140a12,12,0,1,1-12-12A12,12,0,0,1,96,140Zm76-12a12,12,0,1,0,12,12A12,12,0,0,0,172,128Zm60-80v88c0,52.93-46.65,96-104,96S24,188.93,24,136V48A16,16,0,0,1,51.31,36.69c.14.14.26.27.38.41L69,57a111.22,111.22,0,0,1,118.1,0L204.31,37.1c.12-.14.24-.27.38-.41A16,16,0,0,1,232,48Zm-16,0-21.56,24.8A8,8,0,0,1,183.63,74,88.86,88.86,0,0,0,168,64.75V88a8,8,0,1,1-16,0V59.05a97.43,97.43,0,0,0-16-2.72V88a8,8,0,1,1-16,0V56.33a97.43,97.43,0,0,0-16,2.72V88a8,8,0,1,1-16,0V64.75A88.86,88.86,0,0,0,72.37,74a8,8,0,0,1-10.81-1.17L40,48v88c0,41.66,35.21,76,80,79.67V195.31l-13.66-13.66a8,8,0,0,1,11.32-11.31L128,180.68l10.34-10.34a8,8,0,0,1,11.32,11.31L136,195.31v20.36c44.79-3.69,80-38,80-79.67Z"/></symbol><symbol id="fl-i-cat-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M222.83,33.54a16,16,0,0,0-18.14,3.15c-.14.14-.26.27-.38.41L187.05,57A111.28,111.28,0,0,0,69,57L51.69,37.1c-.12-.14-.24-.27-.38-.41a16,16,0,0,0-18.14-3.15A16.4,16.4,0,0,0,24,48.46V136c0,49,40.06,89.63,91.56,95.32a4,4,0,0,0,4.44-4v-32l-13.42-13.43a8.22,8.22,0,0,1-.41-11.37,8,8,0,0,1,11.49-.18L128,180.68l10.34-10.35a8,8,0,0,1,11.49.18,8.22,8.22,0,0,1-.41,11.37L136,195.31v32a4,4,0,0,0,4.44,4C191.94,225.62,232,185,232,136V48.46A16.4,16.4,0,0,0,222.83,33.54ZM84,152a12,12,0,1,1,12-12A12,12,0,0,1,84,152Zm20-64a8,8,0,1,1-16,0V69a8,8,0,0,1,16,0Zm32,0a8,8,0,1,1-16,0V64a8,8,0,0,1,16,0Zm16,0V69a8,8,0,0,1,16,0V88a8,8,0,1,1-16,0Zm20,64a12,12,0,1,1,12-12A12,12,0,0,1,172,152Z"/></symbol><symbol id="fl-i-sliders-horizontal" viewBox="0 0 256 256" fill="currentColor"><path d="M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z"/></symbol><symbol id="fl-i-sliders-horizontal-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M32,80a8,8,0,0,1,8-8H77.17a28,28,0,0,1,53.66,0H216a8,8,0,0,1,0,16H130.83a28,28,0,0,1-53.66,0H40A8,8,0,0,1,32,80Zm184,88H194.83a28,28,0,0,0-53.66,0H40a8,8,0,0,0,0,16H141.17a28,28,0,0,0,53.66,0H216a8,8,0,0,0,0-16Z"/></symbol><symbol id="fl-i-ellipsis" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></symbol><symbol id="fl-i-ellipsis-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V96A16,16,0,0,0,224,80ZM60,140a12,12,0,1,1,12-12A12,12,0,0,1,60,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,128,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,196,140Z"/></symbol><symbol id="fl-i-star" viewBox="0 0 256 256" fill="currentColor"><path d="M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z"/></symbol><symbol id="fl-i-star-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z"/></symbol><symbol id="fl-i-calendar-days" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z"/></symbol><symbol id="fl-i-calendar-days-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,48H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24Z"/></symbol><symbol id="fl-i-users" viewBox="0 0 256 256" fill="currentColor"><path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/></symbol><symbol id="fl-i-users-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M164.47,195.63a8,8,0,0,1-6.7,12.37H10.23a8,8,0,0,1-6.7-12.37,95.83,95.83,0,0,1,47.22-37.71,60,60,0,1,1,66.5,0A95.83,95.83,0,0,1,164.47,195.63Zm87.91-.15a95.87,95.87,0,0,0-47.13-37.56A60,60,0,0,0,144.7,54.59a4,4,0,0,0-1.33,6A75.83,75.83,0,0,1,147,150.53a4,4,0,0,0,1.07,5.53,112.32,112.32,0,0,1,29.85,30.83,23.92,23.92,0,0,1,3.65,16.47,4,4,0,0,0,3.95,4.64h60.3a8,8,0,0,0,7.73-5.93A8.22,8.22,0,0,0,252.38,195.48Z"/></symbol><symbol id="fl-i-book-image" viewBox="0 0 256 256" fill="currentColor"><path d="M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24Zm-8,160H72a31.82,31.82,0,0,0-16,4.29V56A16,16,0,0,1,72,40H200Z"/></symbol><symbol id="fl-i-book-image-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216,32V192a8,8,0,0,1-8,8H72a16,16,0,0,0-16,16H192a8,8,0,0,1,0,16H48a8,8,0,0,1-8-8V56A32,32,0,0,1,72,24H208A8,8,0,0,1,216,32Z"/></symbol><symbol id="fl-i-panel-bottom" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM80,84A12,12,0,1,1,68,72,12,12,0,0,1,80,84Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,120,84Z"/></symbol><symbol id="fl-i-panel-bottom-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM68,96A12,12,0,1,1,80,84,12,12,0,0,1,68,96Zm40,0a12,12,0,1,1,12-12A12,12,0,0,1,108,96Z"/></symbol><symbol id="fl-i-image" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V158.75l-26.07-26.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L40,149.37V56ZM40,172l52-52,80,80H40Zm176,28H194.63l-36-36,20-20L216,181.38V200ZM144,100a12,12,0,1,1,12,12A12,12,0,0,1,144,100Z"/></symbol><symbol id="fl-i-image-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM156,88a12,12,0,1,1-12,12A12,12,0,0,1,156,88Zm60,112H40V160.69l46.34-46.35a8,8,0,0,1,11.32,0h0L165,181.66a8,8,0,0,0,11.32-11.32l-17.66-17.65L173,138.34a8,8,0,0,1,11.31,0L216,170.07V200Z"/></symbol><symbol id="fl-i-gallery-horizontal" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V184h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM72,56H216v62.75l-10.07-10.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L72,109.37ZM184,200H40V88H56v80a16,16,0,0,0,16,16H184Zm32-32H72V132l36-36,49.66,49.66a8,8,0,0,0,11.31,0L194.63,120,216,141.38V168ZM160,84a12,12,0,1,1,12,12A12,12,0,0,1,160,84Z"/></symbol><symbol id="fl-i-gallery-horizontal-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V184h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM172,72a12,12,0,1,1-12,12A12,12,0,0,1,172,72Zm12,128H40V88H56v80a16,16,0,0,0,16,16H184Zm32-32H72V120.69l30.34-30.35a8,8,0,0,1,11.32,0L163.31,140,189,114.34a8,8,0,0,1,11.31,0L216,130.07V168Z"/></symbol><symbol id="fl-i-droplet" viewBox="0 0 256 256" fill="currentColor"><path d="M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z"/></symbol><symbol id="fl-i-droplet-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75Zm9.85,105.59a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z"/></symbol><symbol id="fl-i-circle-user-round" viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/></symbol><symbol id="fl-i-circle-user-round-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z"/></symbol><symbol id="fl-i-separator-horizontal" viewBox="0 0 256 256" fill="currentColor"><path d="M214.64,41.36a32,32,0,0,0-50.2,38.89L80.25,164.44a32.06,32.06,0,0,0-38.89,4.94h0a32,32,0,1,0,50.2,6.37l84.19-84.19a32,32,0,0,0,38.89-50.2Zm-139.33,162a16,16,0,0,1-22.64-22.64h0a16,16,0,0,1,22.63,0h0A16,16,0,0,1,75.31,203.33Zm128-128a16,16,0,1,1,0-22.63A16,16,0,0,1,203.33,75.3Z"/></symbol><symbol id="fl-i-separator-horizontal-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M211.81,83.79a28,28,0,0,1-33.12,4.83L88.62,178.69a28,28,0,1,1-44.43-6.48h0a28,28,0,0,1,33.12-4.83l90.07-90.07a28,28,0,1,1,44.43,6.48Z"/></symbol><symbol id="fl-i-sparkles" viewBox="0 0 256 256" fill="currentColor"><path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/></symbol><symbol id="fl-i-sparkles-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z"/></symbol><symbol id="fl-i-paper-plane-tilt" viewBox="0 0 256 256" fill="currentColor"><path d="M227.32,28.68a16,16,0,0,0-15.66-4.08l-.15,0L19.57,82.84a16,16,0,0,0-2.49,29.8L102,154l41.3,84.87A15.86,15.86,0,0,0,157.74,248q.69,0,1.38-.06a15.88,15.88,0,0,0,14-11.51l58.2-191.94c0-.05,0-.1,0-.15A16,16,0,0,0,227.32,28.68ZM157.83,231.85l-.05.14,0-.07-40.06-82.3,48-48a8,8,0,0,0-11.31-11.31l-48,48L24.08,98.25l-.07,0,.14,0L216,40Z"/></symbol><symbol id="fl-i-paper-plane-tilt-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M231.4,44.34s0,.1,0,.15l-58.2,191.94a15.88,15.88,0,0,1-14,11.51q-.69.06-1.38.06a15.86,15.86,0,0,1-14.42-9.15L107,164.15a4,4,0,0,1,.77-4.58l57.92-57.92a8,8,0,0,0-11.31-11.31L96.43,148.26a4,4,0,0,1-4.58.77L17.08,112.64a16,16,0,0,1,2.49-29.8l191.94-58.2.15,0A16,16,0,0,1,231.4,44.34Z"/></symbol><symbol id="fl-i-type" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></symbol><symbol id="fl-i-type-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M200,156c0,6.5-7.33,12-16,12s-16-5.5-16-12,7.33-12,16-12S200,149.5,200,156ZM232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM143.37,172.88l-44-104a8,8,0,0,0-14.74,0l-44,104a8,8,0,0,0,14.74,6.24L66.84,152h50.32l11.47,27.12a8,8,0,0,0,14.74-6.24ZM216,124c0-15.44-14.36-28-32-28a34.86,34.86,0,0,0-20.78,6.68,8,8,0,0,0,9.56,12.83A18.84,18.84,0,0,1,184,112c8.56,0,15.8,5.36,16,11.76v8A35.24,35.24,0,0,0,184,128c-17.64,0-32,12.56-32,28s14.36,28,32,28a35.13,35.13,0,0,0,16.93-4.26A8,8,0,0,0,216,176ZM73.61,136h36.78L92,92.53Z"/></symbol><symbol id="fl-i-refresh-cw" viewBox="0 0 256 256" fill="currentColor"><path d="M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h28.69L182.06,73.37a79.56,79.56,0,0,0-56.13-23.43h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27a96,96,0,0,1,135,.79L208,76.69V48a8,8,0,0,1,16,0ZM186.41,183.29a80,80,0,0,1-112.47-.66L59.31,168H88a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V179.31l14.63,14.63A95.43,95.43,0,0,0,130,222.06h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z"/></symbol><symbol id="fl-i-refresh-cw-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1-5.66-13.66L180.65,72a79.48,79.48,0,0,0-54.72-22.09h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27,96,96,0,0,1,192,60.7l18.36-18.36A8,8,0,0,1,224,48ZM186.41,183.29A80,80,0,0,1,75.35,184l18.31-18.31A8,8,0,0,0,88,152H40a8,8,0,0,0-8,8v48a8,8,0,0,0,13.66,5.66L64,195.3a95.42,95.42,0,0,0,66,26.76h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z"/></symbol><symbol id="fl-i-notebook-pen" viewBox="0 0 256 256" fill="currentColor"><path d="M168,128a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,128Zm-8,24H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16ZM216,40V200a32,32,0,0,1-32,32H72a32,32,0,0,1-32-32V40a8,8,0,0,1,8-8H72V24a8,8,0,0,1,16,0v8h32V24a8,8,0,0,1,16,0v8h32V24a8,8,0,0,1,16,0v8h24A8,8,0,0,1,216,40Zm-16,8H184v8a8,8,0,0,1-16,0V48H136v8a8,8,0,0,1-16,0V48H88v8a8,8,0,0,1-16,0V48H56V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16Z"/></symbol><symbol id="fl-i-notebook-pen-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H184V24a8,8,0,0,0-16,0v8H136V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48a8,8,0,0,0-8,8V200a32,32,0,0,0,32,32H184a32,32,0,0,0,32-32V40A8,8,0,0,0,208,32ZM120,56a8,8,0,0,1,16,0v8a8,8,0,0,1-16,0ZM80,72a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0v8A8,8,0,0,1,80,72Zm80,96H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm24-72a8,8,0,0,1-16,0V56a8,8,0,0,1,16,0Z"/></symbol><symbol id="fl-i-folder-tree" viewBox="0 0 256 256" fill="currentColor"><path d="M160,112h48a16,16,0,0,0,16-16V48a16,16,0,0,0-16-16H160a16,16,0,0,0-16,16V64H128a24,24,0,0,0-24,24v32H72v-8A16,16,0,0,0,56,96H24A16,16,0,0,0,8,112v32a16,16,0,0,0,16,16H56a16,16,0,0,0,16-16v-8h32v32a24,24,0,0,0,24,24h16v16a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V160a16,16,0,0,0-16-16H160a16,16,0,0,0-16,16v16H128a8,8,0,0,1-8-8V88a8,8,0,0,1,8-8h16V96A16,16,0,0,0,160,112ZM56,144H24V112H56v32Zm104,16h48v48H160Zm0-112h48V96H160Z"/></symbol><symbol id="fl-i-folder-tree-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M144,96V80H128a8,8,0,0,0-8,8v80a8,8,0,0,0,8,8h16V160a16,16,0,0,1,16-16h48a16,16,0,0,1,16,16v48a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V192H128a24,24,0,0,1-24-24V136H72v8a16,16,0,0,1-16,16H24A16,16,0,0,1,8,144V112A16,16,0,0,1,24,96H56a16,16,0,0,1,16,16v8h32V88a24,24,0,0,1,24-24h16V48a16,16,0,0,1,16-16h48a16,16,0,0,1,16,16V96a16,16,0,0,1-16,16H160A16,16,0,0,1,144,96Z"/></symbol><symbol id="fl-i-history" viewBox="0 0 256 256" fill="currentColor"><path d="M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z"/></symbol><symbol id="fl-i-history-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128A96,96,0,0,1,62.11,197.82a8,8,0,1,1,11-11.64A80,80,0,1,0,71.43,71.43C67.9,75,64.58,78.51,61.35,82L77.66,98.34A8,8,0,0,1,72,112H32a8,8,0,0,1-8-8V64a8,8,0,0,1,13.66-5.66L50,70.7c3.22-3.49,6.54-7,10.06-10.55A96,96,0,0,1,224,128ZM128,72a8,8,0,0,0-8,8v48a8,8,0,0,0,3.88,6.86l40,24a8,8,0,1,0,8.24-13.72L136,123.47V80A8,8,0,0,0,128,72Z"/></symbol><symbol id="fl-i-notebook" viewBox="0 0 256 256" fill="currentColor"><path d="M184,112a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h64A8,8,0,0,1,184,112Zm-8,24H112a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm48-88V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM48,208H72V48H48Zm160,0V48H88V208H208Z"/></symbol><symbol id="fl-i-notebook-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM80,208H48V48H80Zm96-56H112a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H112a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z"/></symbol><symbol id="fl-i-blend" viewBox="0 0 256 256" fill="currentColor"><path d="M174.63,81.37a80,80,0,1,0-93.26,93.26,80,80,0,1,0,93.26-93.26ZM100.69,136,120,155.31A63.48,63.48,0,0,1,96,160,63.48,63.48,0,0,1,100.69,136Zm33.75,11.13-25.57-25.57a64.65,64.65,0,0,1,12.69-12.69l25.57,25.57A64.65,64.65,0,0,1,134.44,147.13ZM155.31,120,136,100.69A63.48,63.48,0,0,1,160,96,63.48,63.48,0,0,1,155.31,120ZM32,96a64,64,0,0,1,126-16A80.08,80.08,0,0,0,80.05,158,64.11,64.11,0,0,1,32,96ZM160,224A64.11,64.11,0,0,1,98,176,80.08,80.08,0,0,0,176,98,64,64,0,0,1,160,224Z"/></symbol><symbol id="fl-i-blend-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M174.63,81.37a80,80,0,1,0-93.26,93.26,80,80,0,1,0,93.26-93.26ZM32,96a64,64,0,0,1,126-16A80.08,80.08,0,0,0,80.05,158,64.11,64.11,0,0,1,32,96ZM160,224A64.11,64.11,0,0,1,98,176,80.08,80.08,0,0,0,176,98,64,64,0,0,1,160,224Z"/></symbol><symbol id="fl-i-plug" viewBox="0 0 256 256" fill="currentColor"><path d="M237.66,66.34a8,8,0,0,0-11.32,0L192,100.69,155.31,64l34.35-34.34a8,8,0,1,0-11.32-11.32L144,52.69,117.66,26.34a8,8,0,0,0-11.32,11.32L112.69,44l-53,53a40,40,0,0,0,0,56.57l15.71,15.71L26.34,218.34a8,8,0,0,0,11.32,11.32l49.09-49.09,15.71,15.71a40,40,0,0,0,56.57,0l53-53,6.34,6.35a8,8,0,0,0,11.32-11.32L203.31,112l34.35-34.34A8,8,0,0,0,237.66,66.34ZM147.72,185a24,24,0,0,1-33.95,0L71,142.23a24,24,0,0,1,0-33.95l53-53L200.69,132Z"/></symbol><symbol id="fl-i-plug-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M237.66,77.66,203.31,112l26.35,26.34a8,8,0,0,1-11.32,11.32L212,143.31l-53,53a40,40,0,0,1-56.57,0L86.75,180.57,37.66,229.66a8,8,0,0,1-11.32-11.32l49.09-49.09L59.72,153.54a40,40,0,0,1,0-56.57l53-53-6.35-6.34a8,8,0,0,1,11.32-11.32L144,52.69l34.34-34.35a8,8,0,1,1,11.32,11.32L155.31,64,192,100.69l34.34-34.35a8,8,0,0,1,11.32,11.32Z"/></symbol><symbol id="fl-i-headphones" viewBox="0 0 256 256" fill="currentColor"><path d="M201.89,54.66A103.43,103.43,0,0,0,128.79,24H128A104,104,0,0,0,24,128v56a24,24,0,0,0,24,24H64a24,24,0,0,0,24-24V144a24,24,0,0,0-24-24H40.36A88,88,0,0,1,128,40h.67a87.71,87.71,0,0,1,87,80H192a24,24,0,0,0-24,24v40a24,24,0,0,0,24,24h16a24,24,0,0,0,24-24V128A103.41,103.41,0,0,0,201.89,54.66ZM64,136a8,8,0,0,1,8,8v40a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V136Zm152,48a8,8,0,0,1-8,8H192a8,8,0,0,1-8-8V144a8,8,0,0,1,8-8h24Z"/></symbol><symbol id="fl-i-headphones-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M232,128v56a24,24,0,0,1-24,24H192a24,24,0,0,1-24-24V144a24,24,0,0,1,24-24h23.65a87.71,87.71,0,0,0-87-80H128a88,88,0,0,0-87.64,80H64a24,24,0,0,1,24,24v40a24,24,0,0,1-24,24H48a24,24,0,0,1-24-24V128A104.11,104.11,0,0,1,201.89,54.66,103.41,103.41,0,0,1,232,128Z"/></symbol><symbol id="fl-i-blocks" viewBox="0 0 256 256" fill="currentColor"><path d="M220.27,158.54a8,8,0,0,0-7.7-.46,20,20,0,1,1,0-36.16A8,8,0,0,0,224,114.69V72a16,16,0,0,0-16-16H171.78a35.36,35.36,0,0,0,.22-4,36.11,36.11,0,0,0-11.36-26.24,36,36,0,0,0-60.55,23.62,36.56,36.56,0,0,0,.14,6.62H64A16,16,0,0,0,48,72v32.22a35.36,35.36,0,0,0-4-.22,36.12,36.12,0,0,0-26.24,11.36,35.7,35.7,0,0,0-9.69,27,36.08,36.08,0,0,0,33.31,33.6,35.68,35.68,0,0,0,6.62-.14V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V165.31A8,8,0,0,0,220.27,158.54ZM208,208H64V165.31a8,8,0,0,0-11.43-7.23,20,20,0,1,1,0-36.16A8,8,0,0,0,64,114.69V72h46.69a8,8,0,0,0,7.23-11.43,20,20,0,1,1,36.16,0A8,8,0,0,0,161.31,72H208v32.23a35.68,35.68,0,0,0-6.62-.14A36,36,0,0,0,204,176a35.36,35.36,0,0,0,4-.22Z"/></symbol><symbol id="fl-i-blocks-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M165.78,224H208a16,16,0,0,0,16-16V170.35A8,8,0,0,0,212.94,163a23.37,23.37,0,0,1-8.94,1.77c-13.23,0-24-11.1-24-24.73s10.77-24.73,24-24.73a23.37,23.37,0,0,1,8.94,1.77A8,8,0,0,0,224,109.65V72a16,16,0,0,0-16-16H171.78a35.36,35.36,0,0,0,.22-4,36,36,0,0,0-72,0,35.36,35.36,0,0,0,.22,4H64A16,16,0,0,0,48,72v32.22a35.36,35.36,0,0,0-4-.22,36,36,0,0,0,0,72,35.36,35.36,0,0,0,4-.22V208a16,16,0,0,0,16,16h42.22"/></symbol><symbol id="fl-i-book-marked" viewBox="0 0 256 256" fill="currentColor"><path d="M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24ZM120,40h48v72L148.79,97.6a8,8,0,0,0-9.6,0L120,112Zm80,144H72a31.82,31.82,0,0,0-16,4.29V56A16,16,0,0,1,72,40h32v88a8,8,0,0,0,12.8,6.4L144,114l27.21,20.4A8,8,0,0,0,176,136a8,8,0,0,0,8-8V40h16Z"/></symbol><symbol id="fl-i-book-marked-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24Zm-24,96-25.61-19.2a4,4,0,0,0-4.8,0L128,120V40h56Z"/></symbol><symbol id="fl-i-scroll-text" viewBox="0 0 256 256" fill="currentColor"><path d="M96,104a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H104A8,8,0,0,1,96,104Zm8,40h64a8,8,0,0,0,0-16H104a8,8,0,0,0,0,16Zm128,48a32,32,0,0,1-32,32H88a32,32,0,0,1-32-32V64a16,16,0,0,0-32,0c0,5.74,4.83,9.62,4.88,9.66h0A8,8,0,0,1,24,88a7.89,7.89,0,0,1-4.79-1.61h0C18.05,85.54,8,77.61,8,64A32,32,0,0,1,40,32H176a32,32,0,0,1,32,32V168h8a8,8,0,0,1,4.8,1.6C222,170.46,232,178.39,232,192ZM96.26,173.48A8.07,8.07,0,0,1,104,168h88V64a16,16,0,0,0-16-16H67.69A31.71,31.71,0,0,1,72,64V192a16,16,0,0,0,32,0c0-5.74-4.83-9.62-4.88-9.66A7.82,7.82,0,0,1,96.26,173.48ZM216,192a12.58,12.58,0,0,0-3.23-8h-94a26.92,26.92,0,0,1,1.21,8,31.82,31.82,0,0,1-4.29,16H200A16,16,0,0,0,216,192Z"/></symbol><symbol id="fl-i-scroll-text-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M220.8,169.6A8,8,0,0,0,216,168h-8V64a32,32,0,0,0-32-32H40A32,32,0,0,0,8,64C8,77.61,18.05,85.54,19.2,86.4h0A7.89,7.89,0,0,0,24,88a8,8,0,0,0,4.87-14.33h0C28.83,73.62,24,69.74,24,64a16,16,0,0,1,32,0V192a32,32,0,0,0,32,32H200a32,32,0,0,0,32-32C232,178.39,222,170.46,220.8,169.6ZM104,96h64a8,8,0,0,1,0,16H104a8,8,0,0,1,0-16Zm-8,40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H104A8,8,0,0,1,96,136Zm104,72H107.71A31.82,31.82,0,0,0,112,192a26.92,26.92,0,0,0-1.21-8h102a12.58,12.58,0,0,1,3.23,8A16,16,0,0,1,200,208Z"/></symbol><symbol id="fl-i-shield-check" viewBox="0 0 256 256" fill="currentColor"><path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/></symbol><symbol id="fl-i-shield-check-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm-34.32,69.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z"/></symbol><symbol id="fl-i-info" viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z"/></symbol><symbol id="fl-i-info-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm-4,48a12,12,0,1,1-12,12A12,12,0,0,1,124,72Zm12,112a16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40a8,8,0,0,1,0,16Z"/></symbol><symbol id="fl-i-link" viewBox="0 0 256 256" fill="currentColor"><path d="M240,88.23a54.43,54.43,0,0,1-16,37L189.25,160a54.27,54.27,0,0,1-38.63,16h-.05A54.63,54.63,0,0,1,96,119.84a8,8,0,0,1,16,.45A38.62,38.62,0,0,0,150.58,160h0a38.39,38.39,0,0,0,27.31-11.31l34.75-34.75a38.63,38.63,0,0,0-54.63-54.63l-11,11A8,8,0,0,1,135.7,59l11-11A54.65,54.65,0,0,1,224,48,54.86,54.86,0,0,1,240,88.23ZM109,185.66l-11,11A38.41,38.41,0,0,1,70.6,208h0a38.63,38.63,0,0,1-27.29-65.94L78,107.31A38.63,38.63,0,0,1,144,135.71a8,8,0,0,0,16,.45A54.86,54.86,0,0,0,144,96a54.65,54.65,0,0,0-77.27,0L32,130.75A54.62,54.62,0,0,0,70.56,224h0a54.28,54.28,0,0,0,38.64-16l11-11A8,8,0,0,0,109,185.66Z"/></symbol><symbol id="fl-i-link-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM115.7,192.49a43.31,43.31,0,0,1-55-66.43l25.37-25.37a43.35,43.35,0,0,1,61.25,0,42.9,42.9,0,0,1,9.95,15.43,8,8,0,1,1-15,5.6A27.33,27.33,0,0,0,97.37,112L72,137.37a27.32,27.32,0,0,0,34.68,41.91,8,8,0,1,1,9,13.21Zm79.61-62.55-25.37,25.37A43,43,0,0,1,139.32,168h0a43.35,43.35,0,0,1-40.53-28.12,8,8,0,1,1,15-5.6A27.35,27.35,0,0,0,139.28,152h0a27.14,27.14,0,0,0,19.32-8L184,118.63a27.32,27.32,0,0,0-34.68-41.91,8,8,0,1,1-9-13.21,43.32,43.32,0,0,1,55,66.43Z"/></symbol><symbol id="fl-i-bookmark" viewBox="0 0 256 256" fill="currentColor"><path d="M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,16V161.57l-51.77-32.35a8,8,0,0,0-8.48,0L72,161.56V48ZM132.23,177.22a8,8,0,0,0-8.48,0L72,209.57V180.43l56-35,56,35v29.14Z"/></symbol><symbol id="fl-i-bookmark-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32ZM132.23,177.22a8,8,0,0,0-8.48,0L72,209.57V180.43l56-35,56,35v29.14Z"/></symbol><symbol id="fl-i-chevron-down" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></symbol><symbol id="fl-i-chevron-down-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z"/></symbol><symbol id="fl-i-layers" viewBox="0 0 256 256" fill="currentColor"><path d="M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z"/></symbol><symbol id="fl-i-layers-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M220,169.09l-92,53.65L36,169.09A8,8,0,0,0,28,182.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,169.09Z"/><path d="M220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09Z"/><path d="M28,86.91l96,56a8,8,0,0,0,8.06,0l96-56a8,8,0,0,0,0-13.82l-96-56a8,8,0,0,0-8.06,0l-96,56a8,8,0,0,0,0,13.82Z"/></symbol><symbol id="fl-i-plus" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></symbol><symbol id="fl-i-plus-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z"/></symbol><symbol id="fl-i-menu" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></symbol><symbol id="fl-i-menu-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM192,184H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Z"/></symbol><symbol id="fl-i-pen" viewBox="0 0 256 256" fill="currentColor"><path d="M227.32,73.37,182.63,28.69a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31l83.67-83.66,3.48,13.9-36.8,36.79a8,8,0,0,0,11.31,11.32l40-40a8,8,0,0,0,2.11-7.6l-6.9-27.61L227.32,96A16,16,0,0,0,227.32,73.37ZM48,179.31,76.69,208H48Zm48,25.38L51.31,160,136,75.31,180.69,120Zm96-96L147.32,64l24-24L216,84.69Z"/></symbol><symbol id="fl-i-pen-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M227.32,73.37,182.63,28.69a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31l83.67-83.66,3.48,13.9-36.8,36.79a8,8,0,0,0,11.31,11.32l40-40a8,8,0,0,0,2.11-7.6l-6.9-27.61L227.32,96A16,16,0,0,0,227.32,73.37ZM192,108.69,147.32,64l24-24L216,84.69Z"/></symbol><symbol id="fl-i-step-forward" viewBox="0 0 256 256" fill="currentColor"><path d="M200,32a8,8,0,0,0-8,8v69.23L72.43,34.45A15.95,15.95,0,0,0,48,47.88V208.12a16,16,0,0,0,24.43,13.43L192,146.77V216a8,8,0,0,0,16,0V40A8,8,0,0,0,200,32ZM64,207.93V48.05l127.84,80Z"/></symbol><symbol id="fl-i-step-forward-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,40V216a8,8,0,0,1-16,0V146.77L72.43,221.55A15.95,15.95,0,0,1,48,208.12V47.88A15.95,15.95,0,0,1,72.43,34.45L192,109.23V40a8,8,0,0,1,16,0Z"/></symbol><symbol id="fl-i-stop" viewBox="0 0 256 256" fill="currentColor"><path d="M200,40H56A16,16,0,0,0,40,56V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,160H56V56H200V200Z"/></symbol><symbol id="fl-i-stop-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z"/></symbol><symbol id="fl-i-send" viewBox="0 0 256 256" fill="currentColor"><path d="M227.32,28.68a16,16,0,0,0-15.66-4.08l-.15,0L19.57,82.84a16,16,0,0,0-2.49,29.8L102,154l41.3,84.87A15.86,15.86,0,0,0,157.74,248q.69,0,1.38-.06a15.88,15.88,0,0,0,14-11.51l58.2-191.94c0-.05,0-.1,0-.15A16,16,0,0,0,227.32,28.68ZM157.83,231.85l-.05.14,0-.07-40.06-82.3,48-48a8,8,0,0,0-11.31-11.31l-48,48L24.08,98.25l-.07,0,.14,0L216,40Z"/></symbol><symbol id="fl-i-send-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M231.4,44.34s0,.1,0,.15l-58.2,191.94a15.88,15.88,0,0,1-14,11.51q-.69.06-1.38.06a15.86,15.86,0,0,1-14.42-9.15L107,164.15a4,4,0,0,1,.77-4.58l57.92-57.92a8,8,0,0,0-11.31-11.31L96.43,148.26a4,4,0,0,1-4.58.77L17.08,112.64a16,16,0,0,1,2.49-29.8l191.94-58.2.15,0A16,16,0,0,1,231.4,44.34Z"/></symbol><symbol id="fl-i-x" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></symbol><symbol id="fl-i-x-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></symbol><symbol id="fl-i-check" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></symbol><symbol id="fl-i-check-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z"/></symbol><symbol id="fl-i-eye-off" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></symbol><symbol id="fl-i-eye-off-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M96.68,57.87a4,4,0,0,1,2.08-6.6A130.13,130.13,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41a8,8,0,0,1,0,6.5c-.35.79-8.82,19.57-27.65,38.4q-4.28,4.26-8.79,8.07a4,4,0,0,1-5.55-.36ZM213.92,210.62a8,8,0,1,1-11.84,10.76L180,197.13A127.21,127.21,0,0,1,128,208c-34.88,0-66.57-13.26-91.66-38.34C17.51,150.83,9,132.05,8.69,131.26a8,8,0,0,1,0-6.5C9,124,17.51,105.18,36.34,86.35a135,135,0,0,1,25-19.78L42.08,45.38A8,8,0,1,1,53.92,34.62Zm-65.49-48.25-52.69-58a40,40,0,0,0,52.69,58Z"/></symbol><symbol id="fl-i-log-out" viewBox="0 0 256 256" fill="currentColor"><path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/></symbol><symbol id="fl-i-log-out-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40A8,8,0,0,0,176,88v32H112a8,8,0,0,0,0,16h64v32a8,8,0,0,0,13.66,5.66l40-40A8,8,0,0,0,229.66,122.34Z"/></symbol><symbol id="fl-i-rotate-ccw" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></symbol><symbol id="fl-i-rotate-ccw-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L60.63,81.29l17,17A8,8,0,0,1,72,112H24a8,8,0,0,1-8-8V56A8,8,0,0,1,29.66,50.3L49.31,70,60.25,60A96,96,0,0,1,224,128Z"/></symbol><symbol id="fl-i-arrow-up" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></symbol><symbol id="fl-i-arrow-up-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M207.39,115.06A8,8,0,0,1,200,120H136v96a8,8,0,0,1-16,0V120H56a8,8,0,0,1-5.66-13.66l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,207.39,115.06Z"/></symbol><symbol id="fl-i-arrow-down" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></symbol><symbol id="fl-i-arrow-down-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72A8,8,0,0,1,56,136h64V40a8,8,0,0,1,16,0v96h64a8,8,0,0,1,5.66,13.66Z"/></symbol><symbol id="fl-i-file" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z"/></symbol><symbol id="fl-i-file-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM152,88V44l44,44Z"/></symbol><symbol id="fl-i-memory" viewBox="0 0 256 256" fill="currentColor"><path d="M232,56H24A16,16,0,0,0,8,72V200a8,8,0,0,0,16,0V184H40v16a8,8,0,0,0,16,0V184H72v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V72A16,16,0,0,0,232,56ZM24,72H232v96H24Zm88,80a8,8,0,0,0,8-8V96a8,8,0,0,0-8-8H48a8,8,0,0,0-8,8v48a8,8,0,0,0,8,8ZM56,104h48v32H56Zm88,48h64a8,8,0,0,0,8-8V96a8,8,0,0,0-8-8H144a8,8,0,0,0-8,8v48A8,8,0,0,0,144,152Zm8-48h48v32H152Z"/></symbol><symbol id="fl-i-memory-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M232,56H24A16,16,0,0,0,8,72V200a8,8,0,0,0,16,0V184H40v16a8,8,0,0,0,16,0V184H72v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V184h16v16a8,8,0,0,0,16,0V72A16,16,0,0,0,232,56ZM208,96v48H144V96Zm-96,0v48H48V96Z"/></symbol><symbol id="fl-i-download" viewBox="0 0 256 256" fill="currentColor"><path d="M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0-11.32-11.32L136,124.69V32a8,8,0,0,0-16,0v92.69L93.66,98.34a8,8,0,0,0-11.32,11.32Z"/></symbol><symbol id="fl-i-download-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z"/></symbol><symbol id="fl-i-function" viewBox="0 0 256 256" fill="currentColor"><path d="M208,40a8,8,0,0,1-8,8H170.71a24,24,0,0,0-23.62,19.71L137.59,120H184a8,8,0,0,1,0,16H134.68l-10,55.16A40,40,0,0,1,85.29,224H56a8,8,0,0,1,0-16H85.29a24,24,0,0,0,23.62-19.71l9.5-52.29H72a8,8,0,0,1,0-16h49.32l10-55.16A40,40,0,0,1,170.71,32H200A8,8,0,0,1,208,40Z"/></symbol><symbol id="fl-i-function-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM176,72H159.92a16,16,0,0,0-15.73,13l-6.55,35H168a8,8,0,0,1,0,16H134.64l-7.11,37.9A32,32,0,0,1,96.08,200H80a8,8,0,0,1,0-16H96.08A16,16,0,0,0,111.81,171L118.36,136H88a8,8,0,0,1,0-16h33.36l7.11-37.9A32,32,0,0,1,159.92,56H176a8,8,0,0,1,0,16Z"/></symbol><symbol id="fl-i-resize" viewBox="0 0 256 256" fill="currentColor"><path d="M136,112H48a8,8,0,0,0-8,8v88a8,8,0,0,0,8,8h88a8,8,0,0,0,8-8V120A8,8,0,0,0,136,112Zm-8,88H56V128h72Zm88-16v16a16,16,0,0,1-16,16H176a8,8,0,0,1,0-16h24V184a8,8,0,0,1,16,0Zm0-72v32a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm0-56V72a8,8,0,0,1-16,0V56H184a8,8,0,0,1,0-16h16A16,16,0,0,1,216,56Zm-64-8a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,48ZM40,80V56A16,16,0,0,1,56,40H72a8,8,0,0,1,0,16H56V80a8,8,0,0,1-16,0Z"/></symbol><symbol id="fl-i-resize-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M144,120v88a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V120a8,8,0,0,1,8-8h88A8,8,0,0,1,144,120Zm64,56a8,8,0,0,0-8,8v16H176a8,8,0,0,0,0,16h24a16,16,0,0,0,16-16V184A8,8,0,0,0,208,176Zm0-72a8,8,0,0,0-8,8v32a8,8,0,0,0,16,0V112A8,8,0,0,0,208,104Zm-8-64H184a8,8,0,0,0,0,16h16V72a8,8,0,0,0,16,0V56A16,16,0,0,0,200,40Zm-56,0H112a8,8,0,0,0,0,16h32a8,8,0,0,0,0-16ZM48,88a8,8,0,0,0,8-8V56H72a8,8,0,0,0,0-16H56A16,16,0,0,0,40,56V80A8,8,0,0,0,48,88Z"/></symbol><symbol id="fl-i-key" viewBox="0 0 256 256" fill="currentColor"><path d="M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a8,8,0,0,0,8-8V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM224,98.1c-1.09,34.09-29.75,61.86-63.89,61.9H160a63.7,63.7,0,0,1-23.65-4.51,8,8,0,0,0-8.84,1.68L116.69,168H96a8,8,0,0,0-8,8v16H72a8,8,0,0,0-8,8v16H40V187.31l58.83-58.82a8,8,0,0,0,1.68-8.84A63.72,63.72,0,0,1,96,95.92c0-34.14,27.81-62.8,61.9-63.89A64,64,0,0,1,224,98.1ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"/></symbol><symbol id="fl-i-key-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a8,8,0,0,0,8-8V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM180,92a16,16,0,1,1,16-16A16,16,0,0,1,180,92Z"/></symbol><symbol id="fl-i-folders" viewBox="0 0 256 256" fill="currentColor"><path d="M224,64H154.67L126.93,43.2a16.12,16.12,0,0,0-9.6-3.2H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H192.89A15.13,15.13,0,0,0,208,200.89V184h16.89A15.13,15.13,0,0,0,240,168.89V80A16,16,0,0,0,224,64ZM192,200H40V88H85.33l29.87,22.4A8,8,0,0,0,120,112h72Zm32-32H208V112a16,16,0,0,0-16-16H122.67L94.93,75.2a16.12,16.12,0,0,0-9.6-3.2H72V56h45.33L147.2,78.4A8,8,0,0,0,152,80h72Z"/></symbol><symbol id="fl-i-folders-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,64H154.67L126.93,43.2a16.12,16.12,0,0,0-9.6-3.2H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H192.89A15.13,15.13,0,0,0,208,200.89V184h16.89A15.13,15.13,0,0,0,240,168.89V80A16,16,0,0,0,224,64Zm0,104H208V112a16,16,0,0,0-16-16H122.67L94.93,75.2a16.12,16.12,0,0,0-9.6-3.2H72V56h45.33L147.2,78.4A8,8,0,0,0,152,80h72Z"/></symbol><symbol id="fl-i-scroll" viewBox="0 0 256 256" fill="currentColor"><path d="M96,104a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H104A8,8,0,0,1,96,104Zm8,40h64a8,8,0,0,0,0-16H104a8,8,0,0,0,0,16Zm128,48a32,32,0,0,1-32,32H88a32,32,0,0,1-32-32V64a16,16,0,0,0-32,0c0,5.74,4.83,9.62,4.88,9.66h0A8,8,0,0,1,24,88a7.89,7.89,0,0,1-4.79-1.61h0C18.05,85.54,8,77.61,8,64A32,32,0,0,1,40,32H176a32,32,0,0,1,32,32V168h8a8,8,0,0,1,4.8,1.6C222,170.46,232,178.39,232,192ZM96.26,173.48A8.07,8.07,0,0,1,104,168h88V64a16,16,0,0,0-16-16H67.69A31.71,31.71,0,0,1,72,64V192a16,16,0,0,0,32,0c0-5.74-4.83-9.62-4.88-9.66A7.82,7.82,0,0,1,96.26,173.48ZM216,192a12.58,12.58,0,0,0-3.23-8h-94a26.92,26.92,0,0,1,1.21,8,31.82,31.82,0,0,1-4.29,16H200A16,16,0,0,0,216,192Z"/></symbol><symbol id="fl-i-scroll-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M220.8,169.6A8,8,0,0,0,216,168h-8V64a32,32,0,0,0-32-32H40A32,32,0,0,0,8,64C8,77.61,18.05,85.54,19.2,86.4h0A7.89,7.89,0,0,0,24,88a8,8,0,0,0,4.87-14.33h0C28.83,73.62,24,69.74,24,64a16,16,0,0,1,32,0V192a32,32,0,0,0,32,32H200a32,32,0,0,0,32-32C232,178.39,222,170.46,220.8,169.6ZM104,96h64a8,8,0,0,1,0,16H104a8,8,0,0,1,0-16Zm-8,40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H104A8,8,0,0,1,96,136Zm104,72H107.71A31.82,31.82,0,0,0,112,192a26.92,26.92,0,0,0-1.21-8h102a12.58,12.58,0,0,1,3.23,8A16,16,0,0,1,200,208Z"/></symbol><symbol id="fl-i-tag" viewBox="0 0 256 256" fill="currentColor"><path d="M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z"/></symbol><symbol id="fl-i-tag-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63ZM84,96A12,12,0,1,1,96,84,12,12,0,0,1,84,96Z"/></symbol><symbol id="fl-i-cards" viewBox="0 0 256 256" fill="currentColor"><path d="M184,72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V88A16,16,0,0,0,184,72Zm0,128H40V88H184V200ZM232,56V176a8,8,0,0,1-16,0V56H64a8,8,0,0,1,0-16H216A16,16,0,0,1,232,56Z"/></symbol><symbol id="fl-i-cards-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M200,88V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V88A16,16,0,0,1,40,72H184A16,16,0,0,1,200,88Zm16-48H64a8,8,0,0,0,0,16H216V176a8,8,0,0,0,16,0V56A16,16,0,0,0,216,40Z"/></symbol><symbol id="fl-i-books" viewBox="0 0 256 256" fill="currentColor"><path d="M231.65,194.55,198.46,36.75a16,16,0,0,0-19-12.39L132.65,34.42a16.08,16.08,0,0,0-12.3,19l33.19,157.8A16,16,0,0,0,169.16,224a16.25,16.25,0,0,0,3.38-.36l46.81-10.06A16.09,16.09,0,0,0,231.65,194.55ZM136,50.15c0-.06,0-.09,0-.09l46.8-10,3.33,15.87L139.33,66Zm6.62,31.47,46.82-10.05,3.34,15.9L146,97.53Zm6.64,31.57,46.82-10.06,13.3,63.24-46.82,10.06ZM216,197.94l-46.8,10-3.33-15.87L212.67,182,216,197.85C216,197.91,216,197.94,216,197.94ZM104,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32ZM56,48h48V64H56Zm0,32h48v96H56Zm48,128H56V192h48v16Z"/></symbol><symbol id="fl-i-books-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M231.65,194.55,198.46,36.75a16,16,0,0,0-19-12.39L132.65,34.42a16.08,16.08,0,0,0-12.3,19l33.19,157.8A16,16,0,0,0,169.16,224a16.25,16.25,0,0,0,3.38-.36l46.81-10.06A16.09,16.09,0,0,0,231.65,194.55ZM136,50.15c0-.06,0-.09,0-.09l46.8-10,3.33,15.87L139.33,66Zm10,47.38-3.35-15.9,46.82-10.06,3.34,15.9Zm70,100.41-46.8,10-3.33-15.87L212.67,182,216,197.85C216,197.91,216,197.94,216,197.94ZM104,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32ZM56,48h48V64H56Zm48,160H56V192h48v16Z"/></symbol><symbol id="fl-i-chat" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H40A16,16,0,0,0,24,64V224a15.84,15.84,0,0,0,9.25,14.5A16.05,16.05,0,0,0,40,240a15.89,15.89,0,0,0,10.25-3.78l.09-.07L83,208H216a16,16,0,0,0,16-16V64A16,16,0,0,0,216,48ZM40,224h0ZM216,192H80a8,8,0,0,0-5.23,1.95L40,224V64H216Z"/></symbol><symbol id="fl-i-chat-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M232,64V192a16,16,0,0,1-16,16H83l-32.6,28.16-.09.07A15.89,15.89,0,0,1,40,240a16.05,16.05,0,0,1-6.79-1.52A15.84,15.84,0,0,1,24,224V64A16,16,0,0,1,40,48H216A16,16,0,0,1,232,64Z"/></symbol><symbol id="fl-i-copy" viewBox="0 0 256 256" fill="currentColor"><path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"/></symbol><symbol id="fl-i-copy-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32Zm-8,128H176V88a8,8,0,0,0-8-8H96V48H208Z"/></symbol><symbol id="fl-i-note" viewBox="0 0 256 256" fill="currentColor"><path d="M88,96a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H96A8,8,0,0,1,88,96Zm8,40h64a8,8,0,0,0,0-16H96a8,8,0,0,0,0,16Zm32,16H96a8,8,0,0,0,0,16h32a8,8,0,0,0,0-16ZM224,48V156.69A15.86,15.86,0,0,1,219.31,168L168,219.31A15.86,15.86,0,0,1,156.69,224H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM48,208H152V160a8,8,0,0,1,8-8h48V48H48Zm120-40v28.7L196.69,168Z"/></symbol><symbol id="fl-i-note-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H156.69A15.92,15.92,0,0,0,168,219.31L219.31,168A15.92,15.92,0,0,0,224,156.69V48A16,16,0,0,0,208,32ZM96,88h64a8,8,0,0,1,0,16H96a8,8,0,0,1,0-16Zm32,80H96a8,8,0,0,1,0-16h32a8,8,0,0,1,0,16ZM96,136a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm64,68.69V160h44.7Z"/></symbol><symbol id="fl-i-files" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,66.34l-40-40A8,8,0,0,0,168,24H88A16,16,0,0,0,72,40V56H56A16,16,0,0,0,40,72V216a16,16,0,0,0,16,16H168a16,16,0,0,0,16-16V200h16a16,16,0,0,0,16-16V72A8,8,0,0,0,213.66,66.34ZM168,216H56V72h76.69L168,107.31v84.53c0,.06,0,.11,0,.16s0,.1,0,.16V216Zm32-32H184V104a8,8,0,0,0-2.34-5.66l-40-40A8,8,0,0,0,136,56H88V40h76.69L200,75.31Zm-56-32a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h48A8,8,0,0,1,144,152Zm0,32a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h48A8,8,0,0,1,144,184Z"/></symbol><symbol id="fl-i-files-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,66.34l-40-40A8,8,0,0,0,168,24H88A16,16,0,0,0,72,40V56H56A16,16,0,0,0,40,72V216a16,16,0,0,0,16,16H168a16,16,0,0,0,16-16V200h16a16,16,0,0,0,16-16V72A8,8,0,0,0,213.66,66.34ZM136,192H88a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm0-32H88a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm64,24H184V104a8,8,0,0,0-2.34-5.66l-40-40A8,8,0,0,0,136,56H88V40h76.69L200,75.31Z"/></symbol><symbol id="fl-i-columns" viewBox="0 0 256 256" fill="currentColor"><path d="M104,32H64A16,16,0,0,0,48,48V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32Zm0,176H64V48h40ZM192,32H152a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,192,32Zm0,176H152V48h40Z"/></symbol><symbol id="fl-i-columns-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M120,48V208a16,16,0,0,1-16,16H64a16,16,0,0,1-16-16V48A16,16,0,0,1,64,32h40A16,16,0,0,1,120,48Zm72-16H152a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,192,32Z"/></symbol><symbol id="fl-i-user-circle" viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/></symbol><symbol id="fl-i-user-circle-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z"/></symbol><symbol id="fl-i-images" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V184h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM72,56H216v62.75l-10.07-10.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L72,109.37ZM184,200H40V88H56v80a16,16,0,0,0,16,16H184Zm32-32H72V132l36-36,49.66,49.66a8,8,0,0,0,11.31,0L194.63,120,216,141.38V168ZM160,84a12,12,0,1,1,12,12A12,12,0,0,1,160,84Z"/></symbol><symbol id="fl-i-images-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M216,40H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V184h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM172,72a12,12,0,1,1-12,12A12,12,0,0,1,172,72Zm12,128H40V88H56v80a16,16,0,0,0,16,16H184Zm32-32H72V120.69l30.34-30.35a8,8,0,0,1,11.32,0L163.31,140,189,114.34a8,8,0,0,1,11.31,0L216,130.07V168Z"/></symbol><symbol id="fl-i-puzzle-piece" viewBox="0 0 256 256" fill="currentColor"><path d="M220.27,158.54a8,8,0,0,0-7.7-.46,20,20,0,1,1,0-36.16A8,8,0,0,0,224,114.69V72a16,16,0,0,0-16-16H171.78a35.36,35.36,0,0,0,.22-4,36.11,36.11,0,0,0-11.36-26.24,36,36,0,0,0-60.55,23.62,36.56,36.56,0,0,0,.14,6.62H64A16,16,0,0,0,48,72v32.22a35.36,35.36,0,0,0-4-.22,36.12,36.12,0,0,0-26.24,11.36,35.7,35.7,0,0,0-9.69,27,36.08,36.08,0,0,0,33.31,33.6,35.68,35.68,0,0,0,6.62-.14V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V165.31A8,8,0,0,0,220.27,158.54ZM208,208H64V165.31a8,8,0,0,0-11.43-7.23,20,20,0,1,1,0-36.16A8,8,0,0,0,64,114.69V72h46.69a8,8,0,0,0,7.23-11.43,20,20,0,1,1,36.16,0A8,8,0,0,0,161.31,72H208v32.23a35.68,35.68,0,0,0-6.62-.14A36,36,0,0,0,204,176a35.36,35.36,0,0,0,4-.22Z"/></symbol><symbol id="fl-i-puzzle-piece-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M165.78,224H208a16,16,0,0,0,16-16V170.35A8,8,0,0,0,212.94,163a23.37,23.37,0,0,1-8.94,1.77c-13.23,0-24-11.1-24-24.73s10.77-24.73,24-24.73a23.37,23.37,0,0,1,8.94,1.77A8,8,0,0,0,224,109.65V72a16,16,0,0,0-16-16H171.78a35.36,35.36,0,0,0,.22-4,36,36,0,0,0-72,0,35.36,35.36,0,0,0,.22,4H64A16,16,0,0,0,48,72v32.22a35.36,35.36,0,0,0-4-.22,36,36,0,0,0,0,72,35.36,35.36,0,0,0,4-.22V208a16,16,0,0,0,16,16h42.22"/></symbol><symbol id="fl-i-arrow-square-out" viewBox="0 0 256 256" fill="currentColor"><path d="M224,104a8,8,0,0,1-16,0V59.32l-66.33,66.34a8,8,0,0,1-11.32-11.32L196.68,48H152a8,8,0,0,1,0-16h64a8,8,0,0,1,8,8Zm-40,24a8,8,0,0,0-8,8v72H48V80h72a8,8,0,0,0,0-16H48A16,16,0,0,0,32,80V208a16,16,0,0,0,16,16H176a16,16,0,0,0,16-16V136A8,8,0,0,0,184,128Z"/></symbol><symbol id="fl-i-arrow-square-out-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M192,136v72a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V80A16,16,0,0,1,48,64h72a8,8,0,0,1,0,16H48V208H176V136a8,8,0,0,1,16,0Zm32-96a8,8,0,0,0-8-8H152a8,8,0,0,0-5.66,13.66L172.69,72l-42.35,42.34a8,8,0,0,0,11.32,11.32L184,83.31l26.34,26.35A8,8,0,0,0,224,104Z"/></symbol><symbol id="fl-i-caret-up" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></symbol><symbol id="fl-i-caret-up-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M215.39,163.06A8,8,0,0,1,208,168H48a8,8,0,0,1-5.66-13.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,215.39,163.06Z"/></symbol><symbol id="fl-i-caret-down" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></symbol><symbol id="fl-i-caret-down-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z"/></symbol><symbol id="fl-i-square-pen" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,58.34l-32-32a8,8,0,0,0-11.32,0l-96,96A8,8,0,0,0,88,128v32a8,8,0,0,0,8,8h32a8,8,0,0,0,5.66-2.34l96-96A8,8,0,0,0,229.66,58.34ZM124.69,152H104V131.31l64-64L188.69,88ZM200,76.69,179.31,56,192,43.31,212.69,64ZM224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Z"/></symbol><symbol id="fl-i-square-pen-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128v80a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32h80a8,8,0,0,1,0,16H48V208H208V128a8,8,0,0,1,16,0Zm5.66-58.34-96,96A8,8,0,0,1,128,168H96a8,8,0,0,1-8-8V128a8,8,0,0,1,2.34-5.66l96-96a8,8,0,0,1,11.32,0l32,32A8,8,0,0,1,229.66,69.66Zm-17-5.66L192,43.31,179.31,56,200,76.69Z"/></symbol><symbol id="fl-i-push-pin" viewBox="0 0 256 256" fill="currentColor"><path d="M235.32,81.37,174.63,20.69a16,16,0,0,0-22.63,0L98.37,74.49c-10.66-3.34-35-7.37-60.4,13.14a16,16,0,0,0-1.29,23.78L85,159.71,42.34,202.34a8,8,0,0,0,11.32,11.32L96.29,171l48.29,48.29A16,16,0,0,0,155.9,224c.38,0,.75,0,1.13,0a15.93,15.93,0,0,0,11.64-6.33c19.64-26.1,17.75-47.32,13.19-60L235.33,104A16,16,0,0,0,235.32,81.37ZM224,92.69h0l-57.27,57.46a8,8,0,0,0-1.49,9.22c9.46,18.93-1.8,38.59-9.34,48.62L48,100.08c12.08-9.74,23.64-12.31,32.48-12.31A40.13,40.13,0,0,1,96.81,91a8,8,0,0,0,9.25-1.51L163.32,32,224,92.68Z"/></symbol><symbol id="fl-i-push-pin-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M235.33,104l-53.47,53.65c4.56,12.67,6.45,33.89-13.19,60A15.93,15.93,0,0,1,157,224c-.38,0-.75,0-1.13,0a16,16,0,0,1-11.32-4.69L96.29,171,53.66,213.66a8,8,0,0,1-11.32-11.32L85,159.71l-48.3-48.3A16,16,0,0,1,38,87.63c25.42-20.51,49.75-16.48,60.4-13.14L152,20.7a16,16,0,0,1,22.63,0l60.69,60.68A16,16,0,0,1,235.33,104Z"/></symbol><symbol id="fl-i-password" viewBox="0 0 256 256" fill="currentColor"><path d="M48,56V200a8,8,0,0,1-16,0V56a8,8,0,0,1,16,0Zm92,54.5L120,117V96a8,8,0,0,0-16,0v21L84,110.5a8,8,0,0,0-5,15.22l20,6.49-12.34,17a8,8,0,1,0,12.94,9.4l12.34-17,12.34,17a8,8,0,1,0,12.94-9.4l-12.34-17,20-6.49A8,8,0,0,0,140,110.5ZM246,115.64A8,8,0,0,0,236,110.5L216,117V96a8,8,0,0,0-16,0v21l-20-6.49a8,8,0,0,0-4.95,15.22l20,6.49-12.34,17a8,8,0,1,0,12.94,9.4l12.34-17,12.34,17a8,8,0,1,0,12.94-9.4l-12.34-17,20-6.49A8,8,0,0,0,246,115.64Z"/></symbol><symbol id="fl-i-password-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm-19.42,94.71a8,8,0,1,1-13,9.41L184,141.61l-7.63,10.51a8,8,0,1,1-13-9.41l7.64-10.5-12.36-4a8,8,0,1,1,5-15.21L176,117V104a8,8,0,0,1,16,0v13l12.35-4a8,8,0,0,1,5,15.21l-12.36,4Zm-72,0a8,8,0,1,1-13,9.41L112,141.61l-7.63,10.51a8,8,0,1,1-13-9.41l7.64-10.5-12.36-4a8,8,0,1,1,5-15.21L104,117V104a8,8,0,0,1,16,0v13l12.35-4a8,8,0,1,1,5,15.21l-12.36,4ZM64,88v80a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0Z"/></symbol><symbol id="fl-i-calendar" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-96-88v64a8,8,0,0,1-16,0V132.94l-4.42,2.22a8,8,0,0,1-7.16-14.32l16-8A8,8,0,0,1,112,120Zm59.16,30.45L152,176h16a8,8,0,0,1,0,16H136a8,8,0,0,1-6.4-12.8l28.78-38.37A8,8,0,1,0,145.07,132a8,8,0,1,1-13.85-8A24,24,0,0,1,176,136,23.76,23.76,0,0,1,171.16,150.45Z"/></symbol><symbol id="fl-i-calendar-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM112,184a8,8,0,0,1-16,0V132.94l-4.42,2.22a8,8,0,0,1-7.16-14.32l16-8A8,8,0,0,1,112,120Zm56-8a8,8,0,0,1,0,16H136a8,8,0,0,1-6.4-12.8l28.78-38.37A8,8,0,1,0,145.07,132a8,8,0,1,1-13.85-8A24,24,0,0,1,176,136a23.76,23.76,0,0,1-4.84,14.45L152,176ZM48,80V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80Z"/></symbol><symbol id="fl-i-circle" viewBox="0 0 256 256" fill="currentColor"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Z"/></symbol><symbol id="fl-i-circle-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M232,128A104,104,0,1,1,128,24,104.13,104.13,0,0,1,232,128Z"/></symbol><symbol id="fl-i-user" viewBox="0 0 256 256" fill="currentColor"><path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z"/></symbol><symbol id="fl-i-user-fill" viewBox="0 0 256 256" fill="currentColor"><path d="M230.93,220a8,8,0,0,1-6.93,4H32a8,8,0,0,1-6.92-12c15.23-26.33,38.7-45.21,66.09-54.16a72,72,0,1,1,73.66,0c27.39,8.95,50.86,27.83,66.09,54.16A8,8,0,0,1,230.93,220Z"/></symbol></svg>';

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
var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, "0"));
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
    for (let i = 0, p = 0; i < outLen; i++, p += 4) {
      const w = state[i];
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
  for (let p = 2, i = 0; i < out.length; p++) {
    let d = 2;
    while (p % d)
      d++;
    if (d === p) {
      const w = fn(p) % 1 * 2 ** 32 | 0;
      out[i++] = w;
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
function setBig32(out, pos, word) {
  out[pos] = word >>> 24;
  out[pos + 1] = word >>> 16;
  out[pos + 2] = word >>> 8;
  out[pos + 3] = word;
}
var SHA256_S = /* @__PURE__ */ new Int32Array(8);
function sha256Compress(S, W) {
  let A = S[0], B = S[1], C = S[2], D = S[3], E = S[4], F = S[5], G = S[6], H = S[7];
  let T1 = 0, T2 = 0;
  for (let i = 0; i < 64; i += 2) {
    const j = i & 15;
    let w0 = W[j];
    if (i >= 16) {
      const W15 = W[j + 1 & 15], W2 = W[j + 14 & 15];
      w0 = (w0 + ((W15 >>> 7 | W15 << 25) ^ (W15 >>> 18 | W15 << 14) ^ W15 >>> 3) | 0) + (W[j + 9 & 15] + ((W2 >>> 17 | W2 << 15) ^ (W2 >>> 19 | W2 << 13) ^ W2 >>> 10) | 0) | 0;
      W[j] = w0;
    }
    T1 = ((H + SHA256_K[i] | 0) + w0 | 0) + (G ^ E & (F ^ G)) | 0;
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
    const j1 = i + 1 & 15;
    let w1 = W[j1];
    if (i >= 16) {
      const W15 = W[j1 + 1 & 15], W2 = W[j1 + 14 & 15];
      w1 = (w1 + ((W15 >>> 7 | W15 << 25) ^ (W15 >>> 18 | W15 << 14) ^ W15 >>> 3) | 0) + (W[j1 + 9 & 15] + ((W2 >>> 17 | W2 << 15) ^ (W2 >>> 19 | W2 << 13) ^ W2 >>> 10) | 0) | 0;
      W[j1] = w1;
    }
    T1 = ((H + SHA256_K[i + 1] | 0) + w1 | 0) + (G ^ E & (F ^ G)) | 0;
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
    for (let i = pos >>> 2; i < 16; i++)
      W[i] = 0;
    let word = 0;
    let shift = 24;
    for (; pos < blockLen; pos++, shift -= 8)
      word |= input[start + pos] << shift;
    if (len >= start && blockLen < 64)
      W[pos >>> 2] = word | 128 << shift;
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
    for (let i = 0; i < 16; i++)
      W[i] = 0;
    for (let i = 0; i < 8; i++)
      S[i] = 0;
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
    for (let i = 0; i < 16; i++, offset += 4)
      SHA256_W[i] = view.getInt32(offset, false);
    sha256Compress(this.S, SHA256_W);
  }
  roundClean() {
    for (let i = 0; i < 16; i++)
      SHA256_W[i] = 0;
  }
  destroy() {
    this.destroyed = true;
    this.buffer.fill(0);
    for (let i = 0; i < 8; i++)
      this.S[i] = 0;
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
  notes: "id",
  snapshots: "id",
  personaSnippets: "id",
  plotArcs: "id",
  charMeta: "id",
  apiPool: "id",
  woMeta: "id",
  presetDrafts: "id",
  qrSets: "id"
};
var DB_VERSION = 2;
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
    const request = indexedDB.open("FolioDB:" + scope, DB_VERSION);
    let blocked = false;
    request.onblocked = () => {
      blocked = true;
      reject(new Error("\u8BF7\u5173\u95ED\u5176\u4ED6\u9152\u9986\u6807\u7B7E\u9875\u540E\u91CD\u8BD5"));
    };
    request.onerror = () => reject(request.error);
    request.onupgradeneeded = () => {
      const db = request.result;
      for (const [name, keyPath] of Object.entries(tables)) {
        if (db.objectStoreNames.contains(name)) continue;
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
function plainText(input) {
  return purifyText(input, {
    stripThink: true,
    stripStatusBlocks: true,
    stripCodeBlocks: true,
    stripOoc: false,
    stripMarkdown: false
  });
}
function timestamp(value, ctx) {
  if (!value) return 0;
  const ms = Number(value) || Date.parse(value) || Number(ctx.timestampToMoment?.(value));
  return ms > 0 && ms <= 864e13 ? ms : 0;
}
function enabled(value) {
  return value === true || value === "true" || value === 1 || value === "1";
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
      if (skip || !isCountableMessage(row)) continue;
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
          words: countWords(text),
          quote: extractQuote(row.mes, 150, { minSentenceLen: 0 }),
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
    const stats = counter(messages, ctx, exclude, pending);
    if (card.chat !== file) stats.quote = "";
    const part = savePart(card, { file, ...stats }, live2);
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
  function summary(card, ctx) {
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
    if (previous?.files?.length !== files2.length || files2.some((file, i) => previous.files[i] !== file)) {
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
  return { start, refresh, live, summary, files, enqueue, destroy };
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

// src/core/event-bus.js
function createEventBus() {
  const map = /* @__PURE__ */ new Map();
  let errorHandler = null;
  function setErrorHandler(fn) {
    errorHandler = typeof fn === "function" ? fn : null;
  }
  function on(event, handler) {
    if (!event || typeof handler !== "function") return () => {
    };
    let set = map.get(event);
    if (!set) {
      set = /* @__PURE__ */ new Set();
      map.set(event, set);
    }
    set.add(handler);
    return () => off(event, handler);
  }
  function once(event, handler) {
    if (typeof handler !== "function") return () => {
    };
    const wrap = (...args) => {
      off(event, wrap);
      return handler(...args);
    };
    return on(event, wrap);
  }
  function off(event, handler) {
    const set = map.get(event);
    if (!set) return;
    set.delete(handler);
    if (!set.size) map.delete(event);
  }
  function emit(event, payload) {
    const set = map.get(event);
    if (!set?.size) return 0;
    let called = 0;
    for (const handler of [...set]) {
      try {
        handler(payload);
        called++;
      } catch (err) {
        errorHandler?.(event, err);
      }
    }
    return called;
  }
  function clear(event) {
    if (event) map.delete(event);
    else map.clear();
  }
  function listenerCount(event) {
    if (event) return map.get(event)?.size || 0;
    let total = 0;
    for (const set of map.values()) total += set.size;
    return total;
  }
  return { on, once, off, emit, clear, listenerCount, setErrorHandler };
}

// src/core/module-registry.js
var MODULE_CATALOG = [
  {
    id: "env-snapshot",
    name: "\u4E94\u5408\u4E00\u73AF\u5883\u5FEB\u7167",
    desc: "\u4E00\u952E\u6253\u5305\u5E76\u5207\u6362\u9884\u8BBE\u3001\u4E16\u754C\u4E66\u3001\u4EBA\u8BBE\u79EF\u6728\u4E0E API/Key \u914D\u7F6E\uFF0C\u652F\u6301\u5355\u5361\u81EA\u52A8\u7ED1\u5B9A\u3002",
    defaultEnabled: true,
    loader: () => import("./chunks/env-snapshot-BHRCO5LS.js")
  },
  {
    id: "plot-director",
    name: "\u5267\u60C5\u7BA1\u5BB6",
    desc: "\u72EC\u7ACB\u5BFC\u6F14\u4FA7\u804A\u4E0E\u9636\u6BB5\u5267\u60C5\u7EBF\u8282\u70B9\u5361\u7247\uFF0C\u4EE5\u8F7B\u91CF\u4E34\u65F6\u6307\u4EE4\u5F15\u5BFC\u4E3B\u5BF9\u8BDD\uFF0C\u4E0D\u6C61\u67D3\u4E3B\u697C\u5C42\u3002",
    defaultEnabled: true,
    loader: () => import("./chunks/plot-director-U2HR6WWD.js")
  },
  {
    id: "excerpt-studio",
    name: "\u4E66\u6458 / \u6253\u7801\u4E0E\u5C0F\u8BF4\u5BFC\u51FA",
    desc: "\u591A\u5957\u6D77\u62A5\u5206\u4EAB\u6A21\u677F\u3001\u654F\u611F\u8BCD\u8131\u654F\u6253\u7801\u3001\u7EAF\u51C0\u9605\u8BFB\u53CA TXT/Markdown/EPUB \u5BFC\u51FA\u3002",
    defaultEnabled: true,
    loader: () => import("./chunks/excerpt-studio-I7P7EAIC.js")
  },
  {
    id: "wo-advanced",
    name: "\u4E16\u754C\u4E66\u6DF1\u5EA6\u5DE5\u574A",
    desc: "\u53CC\u680F\u7F1D\u5408\u5BF9\u6BD4\u3001\u6362\u5361\u5DEE\u5F02\u8FC1\u79FB\uFF08\u72EC\u5360\u539F\u4F4D\u8986\u76D6\u4FDD\u62A4\uFF09\u53CA\u6D41\u5F0F\u53BB\u91CD\u6539\u7ED1\u3002",
    defaultEnabled: true,
    loader: () => import("./chunks/wo-advanced-AVDJFSEX.js")
  },
  {
    id: "multi-pane",
    name: "\u591A\u7EBF\u5206\u5C4F\u5267\u573A",
    desc: "\u5BBD\u5C4F\u5DE6\u53F3\u53CC\u680F\u5206\u5C4F\u804A\u5929\uFF0C\u7A84\u5C4F\u9876\u90E8\u591A\u6807\u7B7E\u79D2\u5207\uFF0C\u652F\u6301\u6781\u901F\u5E76\u53D1\u4E0E\u517C\u5BB9\u961F\u5217\u3002",
    defaultEnabled: false,
    loader: () => import("./chunks/multi-pane-H2UVAEFK.js")
  }
];
function createModuleRegistry({
  settings: settings2 = {},
  save = () => {
  },
  bus = null,
  catalog = MODULE_CATALOG
} = {}) {
  const defs = new Map(catalog.map((d) => [d.id, d]));
  const instances = /* @__PURE__ */ new Map();
  const inflight = /* @__PURE__ */ new Map();
  const tokens2 = /* @__PURE__ */ new Map();
  const flags = settings2.modules ??= {};
  for (const def of catalog) {
    if (typeof flags[def.id] !== "boolean") {
      flags[def.id] = Boolean(def.defaultEnabled);
    }
  }
  function isEnabled(id) {
    const def = defs.get(id);
    if (!def) return false;
    return flags[id] === void 0 ? Boolean(def.defaultEnabled) : Boolean(flags[id]);
  }
  function isLoaded(id) {
    return instances.has(id);
  }
  function list() {
    return catalog.map((def) => ({
      id: def.id,
      name: def.name,
      desc: def.desc,
      defaultEnabled: Boolean(def.defaultEnabled),
      enabled: isEnabled(def.id),
      loaded: isLoaded(def.id)
    }));
  }
  function unload(id, reason = "unload") {
    inflight.delete(id);
    tokens2.delete(id);
    const inst = instances.get(id);
    if (!inst) return false;
    instances.delete(id);
    try {
      inst.releaseCache?.();
      inst.destroy?.();
    } catch {
    }
    bus?.emit("module:unloaded", { id, reason });
    return true;
  }
  function releaseAllCaches() {
    let released = 0;
    for (const [id, inst] of instances) {
      try {
        if (typeof inst.releaseCache === "function") {
          inst.releaseCache();
          released++;
          bus?.emit("module:cache-released", { id });
        }
      } catch {
      }
    }
    return released;
  }
  function setEnabled2(id, enabled2) {
    if (!defs.has(id)) return false;
    const next = Boolean(enabled2);
    flags[id] = next;
    if (!next) unload(id, "disabled");
    try {
      save();
    } catch {
    }
    bus?.emit("module:toggled", { id, enabled: next });
    return next;
  }
  async function load(id, deps) {
    const def = defs.get(id);
    if (!def || !isEnabled(id)) return null;
    if (instances.has(id)) return instances.get(id);
    if (inflight.has(id)) return inflight.get(id);
    const token = {};
    tokens2.set(id, token);
    const job = Promise.resolve().then(() => def.loader()).then((mod) => {
      if (tokens2.get(id) !== token || !isEnabled(id)) return null;
      const factory = mod?.createModule || mod?.default;
      const inst = typeof factory === "function" ? factory(deps) : mod;
      instances.set(id, inst);
      bus?.emit("module:loaded", { id });
      return inst;
    }).finally(() => {
      if (tokens2.get(id) === token) {
        tokens2.delete(id);
        inflight.delete(id);
      }
    });
    inflight.set(id, job);
    return job;
  }
  function get(id) {
    return instances.get(id) || null;
  }
  function destroyAll() {
    for (const id of [...instances.keys()]) unload(id, "destroy");
    inflight.clear();
    tokens2.clear();
  }
  return {
    list,
    isEnabled,
    isLoaded,
    setEnabled: setEnabled2,
    load,
    get,
    unload,
    releaseAllCaches,
    destroyAll
  };
}

// src/core/tracker.js
var IDLE_CAP_MS = 2 * 60 * 1e3;
var MIN_TICK_MS = 1e3;
function dateKey(ms = Date.now()) {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function monthKey(ms = Date.now()) {
  return dateKey(ms).slice(0, 7);
}
function shortDayLabel(isoDate) {
  const [, m, d] = isoDate.split("-");
  return `${Number(m)}/${Number(d)}`;
}
function addDays(isoDate, delta) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(y, m - 1, d + delta);
  return dateKey(dt.getTime());
}
function createTracker({ db, onUpdate = () => {
} } = {}) {
  const days = /* @__PURE__ */ new Map();
  let lastTickAt = 0;
  let lastCharId = null;
  let loaded = false;
  let persistTimer = 0;
  function ensureDay(key) {
    let rec = days.get(key);
    if (!rec) {
      rec = { id: key, ms: 0, words: 0, chars: {} };
      days.set(key, rec);
    }
    return rec;
  }
  function schedulePersist(rec) {
    if (!db) return;
    clearTimeout(persistTimer);
    persistTimer = setTimeout(() => {
      db.put("sessions", structuredClone(rec)).catch(() => {
      });
    }, 800);
  }
  async function start() {
    if (!db) {
      loaded = true;
      return;
    }
    try {
      const all = await db.all("sessions");
      for (const row of all || []) {
        if (row?.id && /^\d{4}-\d{2}-\d{2}$/.test(row.id)) {
          days.set(row.id, {
            id: row.id,
            ms: Number(row.ms) || 0,
            words: Number(row.words) || 0,
            chars: row.chars && typeof row.chars === "object" ? { ...row.chars } : {}
          });
        }
      }
    } catch {
    }
    loaded = true;
    onUpdate();
  }
  function tick(charId, now = Date.now()) {
    if (!charId) {
      lastTickAt = 0;
      lastCharId = null;
      return 0;
    }
    let added = 0;
    if (lastTickAt > 0 && lastCharId === charId && now > lastTickAt) {
      const delta = now - lastTickAt;
      if (delta >= MIN_TICK_MS && delta <= IDLE_CAP_MS) {
        const key = dateKey(now);
        const rec = ensureDay(key);
        rec.ms += delta;
        rec.chars[charId] = (rec.chars[charId] || 0) + delta;
        added = delta;
        schedulePersist(rec);
      }
    }
    lastTickAt = now;
    lastCharId = charId;
    return added;
  }
  function recordWords(delta, now = Date.now()) {
    const n = Number(delta);
    if (!Number.isFinite(n) || n <= 0) return;
    const rec = ensureDay(dateKey(now));
    rec.words += Math.round(n);
    schedulePersist(rec);
  }
  function resetIdle() {
    lastTickAt = 0;
    lastCharId = null;
  }
  function charMinutes(charId) {
    let total = 0;
    for (const rec of days.values()) {
      total += Number(rec.chars?.[charId]) || 0;
    }
    return Math.round(total / 6e4);
  }
  function summary(now = Date.now(), fallbackTotalWords = 0) {
    const today = dateKey(now);
    const curMonth = monthKey(now);
    const curYear = today.slice(0, 4);
    const todayRec = days.get(today);
    const todayMinutes = Math.round((todayRec?.ms || 0) / 6e4);
    let streakDays = 0;
    let cursor = today;
    const activeDay = (k) => {
      const r = days.get(k);
      return r && (r.ms > 0 || r.words > 0);
    };
    if (!activeDay(cursor)) cursor = addDays(cursor, -1);
    while (activeDay(cursor) && streakDays < 3650) {
      streakDays++;
      cursor = addDays(cursor, -1);
    }
    let monthWords = 0;
    let yearMinutes = 0;
    let yearWords = 0;
    let activeDaysCount = 0;
    let peakDay = { id: today, minutes: 0, words: 0 };
    for (const rec of days.values()) {
      const mins = Math.round((rec.ms || 0) / 6e4);
      if (rec.id.startsWith(curMonth)) monthWords += rec.words || 0;
      if (rec.id.startsWith(curYear)) {
        yearMinutes += mins;
        yearWords += rec.words || 0;
        if (rec.ms > 0 || rec.words > 0) activeDaysCount++;
        if (mins > peakDay.minutes || mins === peakDay.minutes && rec.words > peakDay.words) {
          peakDay = { id: rec.id, minutes: mins, words: rec.words || 0 };
        }
      }
    }
    if (monthWords === 0 && fallbackTotalWords > 0) {
      monthWords = fallbackTotalWords;
    }
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const k = addDays(today, -i);
      const r = days.get(k);
      last7Days.push({
        date: k,
        label: shortDayLabel(k),
        minutes: Math.round((r?.ms || 0) / 6e4),
        words: r?.words || 0
      });
    }
    return {
      loaded,
      todayMinutes,
      streakDays,
      monthWords,
      last7Days,
      annualSummary: {
        year: curYear,
        activeDaysCount,
        totalMinutes: yearMinutes,
        totalWords: yearWords || fallbackTotalWords,
        peakDay
      }
    };
  }
  function destroy() {
    clearTimeout(persistTimer);
    resetIdle();
  }
  return { start, tick, recordWords, resetIdle, charMinutes, summary, destroy };
}

// src/core/diagnostics.js
function hashId(input) {
  const str = String(input ?? "");
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 6);
}
function redactText(input, maxLen = 120) {
  const s = String(input ?? "").replace(/\s+/g, " ").trim();
  if (!s) return "";
  return s.length > maxLen ? `${s.slice(0, maxLen)}\u2026(len=${s.length})` : s;
}
function pushRing(list, item, max = 40) {
  list.push(item);
  if (list.length > max) list.splice(0, list.length - max);
}
function createDiagnostics({
  version = "0.2.0-dev.1",
  startedAt = Date.now(),
  getEnv = () => ({}),
  getCounts = () => ({}),
  getFlags = () => ({})
} = {}) {
  const actions = [];
  const ui = [];
  const trace = [];
  const errors = [];
  const runs = {};
  let domSnapshot = {};
  const stages = {};
  function stamp() {
    const sec = Math.max(0, (Date.now() - startedAt) / 1e3);
    return `+${sec.toFixed(1)}s`;
  }
  function safe2(fn) {
    try {
      return fn();
    } catch {
      return void 0;
    }
  }
  function recordAction(name, rawKey) {
    safe2(() => {
      const entry = rawKey != null ? `${name}:h=${hashId(rawKey)}` : String(name);
      pushRing(actions, `${stamp()} ${redactText(entry, 64)}`, 40);
    });
  }
  function recordUi(kind, descriptor) {
    safe2(() => {
      pushRing(ui, `${stamp()} ${kind}:${redactText(descriptor, 72)}`, 40);
    });
  }
  function recordTrace(mod, key, value) {
    safe2(() => {
      pushRing(trace, `${mod}:${key}=${redactText(value, 48)}`, 60);
    });
  }
  function recordError(mod, err) {
    safe2(() => {
      const msg = err?.message || String(err || "unknown");
      pushRing(errors, `${stamp()} ${mod}:${redactText(msg, 120)}`, 25);
    });
  }
  function recordRun(name) {
    safe2(() => {
      runs[name] = (runs[name] || 0) + 1;
    });
  }
  function snapshotDom(counts, stageName = "live") {
    safe2(() => {
      if (!counts || typeof counts !== "object") return;
      domSnapshot = { ...domSnapshot, ...counts };
      stages[stageName] = { at: stamp(), ...counts };
    });
  }
  function buildPayload() {
    const env = safe2(() => ({ pluginVersion: version, ...getEnv() })) || {
      pluginVersion: version
    };
    const counts = safe2(getCounts) || {};
    const flags = safe2(getFlags) || {};
    return {
      env,
      counts,
      flags,
      actions: [...actions],
      ui: [...ui],
      trace: [...trace],
      errors: [...errors],
      dom: { ...domSnapshot },
      stages: { ...stages },
      runs: { ...runs }
    };
  }
  function build(mode = "dev") {
    const payload = buildPayload();
    if (mode === "short") {
      const e = payload.env;
      return [
        `Folio ${e.pluginVersion} | host=${e.host || "unknown"} ${e.hostVersion || ""}`.trim(),
        `viewport=${e.viewport || "?"} mobile=${Boolean(e.mobileViewport)} path=${e.renderPath || "folio"}`,
        `counts=${JSON.stringify(payload.counts)}`,
        `errors=${payload.errors.length} lastTrace=${payload.trace.slice(-5).join(" | ") || "none"}`,
        `dom=${JSON.stringify(payload.dom)}`
      ].join("\n");
    }
    return JSON.stringify(payload, null, 2);
  }
  return {
    hashId,
    recordAction,
    recordUi,
    recordTrace,
    recordError,
    recordRun,
    snapshotDom,
    buildPayload,
    build
  };
}

// src/theme/slot-registry.js
var MATERIALS = [
  { id: "liquid", name: "\u6DB2\u6001\u73BB\u7483", blur: 24, opacity: 0.72, specular: true },
  { id: "frosted", name: "\u8F7B\u78E8\u7802", blur: 9, opacity: 0.84, specular: false },
  { id: "paper", name: "\u6781\u7B80\u7EB8\u9762", blur: 0, opacity: 1, specular: false },
  { id: "custom", name: "\u81EA\u5B9A\u4E49", blur: 16, opacity: 0.82, specular: true }
];
var BASE_THEMES = {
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
      layoutPreset: { navMode: "auto", shelfStand: 1 }
    }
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
      layoutPreset: { navMode: "auto", shelfStand: 1 }
    }
  }
};
var SLOT_DEFS = [
  { id: "palette", label: "\u6750\u8D28\u4E0E\u914D\u8272", category: "material" },
  { id: "readingTheme", label: "\u9605\u8BFB\u7EB8\u9875", category: "reading" },
  { id: "typography", label: "\u5B57\u4F53\u6392\u7248", category: "typography" },
  { id: "tabbarPack", label: "\u5E95\u680F\u6837\u5F0F", category: "tabbar" },
  { id: "actionIcons", label: "\u56FE\u6807\u5957\u4EF6", category: "tabbar" },
  { id: "splashPack", label: "\u542F\u52A8\u56FE\u96C6", category: "wallpaper" },
  { id: "shelfBanner", label: "\u4E66\u67B6\u6A2A\u5E45", category: "shelf" },
  { id: "cardWatermark", label: "\u7EB8\u7EB9\u4E0E\u6C34\u5370", category: "wallpaper" },
  { id: "avatarFrame", label: "\u5934\u50CF\u8FB9\u6846", category: "shelf" },
  { id: "floorDivider", label: "\u697C\u5C42\u5206\u9694", category: "bubble" },
  { id: "effects", label: "\u73BB\u7483\u4E0E\u5149\u6548", category: "material" },
  { id: "layoutPreset", label: "\u5E03\u5C40\u9884\u8BBE", category: "input" }
];
var PALETTE_CATEGORIES = [
  { id: "material", label: "\u6750\u8D28\u4E0E\u914D\u8272" },
  { id: "wallpaper", label: "\u58C1\u7EB8\u4E0E\u6C34\u5370" },
  { id: "shelf", label: "\u5361\u7247\u4E0E\u4E66\u67B6" },
  { id: "reading", label: "\u9605\u8BFB\u7EB8\u9875" },
  { id: "bubble", label: "\u6C14\u6CE1\u4E0E\u5206\u9694" },
  { id: "input", label: "\u8F93\u5165\u80F6\u56CA" },
  { id: "tabbar", label: "\u5E95\u680F\u4E0E\u56FE\u6807" },
  { id: "typography", label: "\u5B57\u4F53\u6392\u7248" }
];
function resolveSlots(themeId = "paper", overrides = {}) {
  const base = BASE_THEMES[themeId] || BASE_THEMES.paper;
  const resolved = {};
  for (const def of SLOT_DEFS) {
    const ov = overrides?.[def.id];
    const isOverride = ov && ov.source === "override" && ov.value != null;
    resolved[def.id] = {
      source: isOverride ? "override" : "theme",
      linked: ov?.linked !== false,
      value: isOverride ? { ...base.slots[def.id], ...ov.value } : { ...base.slots[def.id] }
    };
  }
  return { base, slots: resolved };
}
function setSlotOverride(settings2, slotId, patch) {
  if (!SLOT_DEFS.some((d) => d.id === slotId)) return null;
  const bag = settings2.slots ??= {};
  const cur = bag[slotId] || { source: "override", linked: true, value: {} };
  bag[slotId] = {
    source: "override",
    linked: cur.linked !== false,
    value: { ...cur.value || {}, ...patch }
  };
  return bag[slotId];
}
function resetSlotToTheme(settings2, slotId) {
  if (!settings2.slots) return;
  if (slotId) delete settings2.slots[slotId];
  else settings2.slots = {};
}

// src/theme/typography-engine.js
var SAFE_FONT_RE = /^[\p{L}\p{N}\s"',._-]+$/u;
function sanitizeFontFamily(raw) {
  const s = String(raw ?? "").trim();
  if (!s || s.length > 120) return "";
  return SAFE_FONT_RE.test(s) ? s : "";
}
function clamp(n, min, max, fallback) {
  const v = Number(n);
  return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
}
function buildTypographyCSS(config = {}, quoteColor = "") {
  const family = sanitizeFontFamily(config.fontFamily);
  const size = clamp(config.size, 12, 24, 15);
  const lineHeight = clamp(config.lineHeight, 1.2, 2.4, 1.72);
  const letterSpacing = clamp(config.letterSpacing, -0.5, 4, 0);
  const paragraphGap = clamp(config.paragraphGap, 0, 28, 12);
  const statusFont = config.statusFontEnabled ? sanitizeFontFamily(config.statusFontFamily) || family : "";
  const proseSel = "body.fl-shell.fl-reading #sheld #chat .mes .mes_text :is(p, li, blockquote, q):not(iframe *, details *, table *, [style], [style] *, [class*='status'] *, [id*='status'] *)";
  const rules = [];
  const decls = [
    `font-size:${size}px`,
    `line-height:${lineHeight}`,
    `letter-spacing:${letterSpacing}px`,
    `margin-bottom:${paragraphGap}px`
  ];
  if (family) decls.push(`font-family:${family}`);
  rules.push(`${proseSel}{${decls.join(";")}}`);
  if (quoteColor && /^#[0-9a-f]{3,8}$/i.test(quoteColor)) {
    rules.push(
      `body.fl-shell.fl-reading #sheld #chat .mes .mes_text q:not([style]){color:${quoteColor}}`
    );
  }
  if (config.statusFontEnabled && statusFont) {
    rules.push(
      `body.fl-shell.fl-reading #sheld #chat .mes .mes_text :is(details, table, [class*='status'], [id*='status']){font-family:${statusFont}}`
    );
  }
  return rules.join("\n");
}
function applyTypography(config = {}, quoteColor = "") {
  if (typeof document === "undefined") return;
  let el = document.getElementById("fl-typography-style");
  if (!el) {
    el = document.createElement("style");
    el.id = "fl-typography-style";
    document.head.append(el);
  }
  el.textContent = buildTypographyCSS(config, quoteColor);
}
function removeTypography() {
  if (typeof document === "undefined") return;
  document.getElementById("fl-typography-style")?.remove();
}

// src/theme/token-applier.js
function hexToRgba(hex, alpha) {
  const m = String(hex || "").match(/^#([0-9a-f]{6})$/i);
  if (!m) return "";
  const n = parseInt(m[1], 16);
  return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${alpha})`;
}
function isTouchDevice() {
  if (typeof window === "undefined") return false;
  return (window.navigator?.maxTouchPoints || 0) > 0 || Boolean(window.matchMedia?.("(pointer: coarse)")?.matches);
}
function createTokenApplier() {
  const activeUrls = /* @__PURE__ */ new Set();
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
      }
    }
    activeUrls.clear();
  }
  function resolveMaterial(settings2) {
    const id = settings2.material || "liquid";
    const preset = MATERIALS.find((m) => m.id === id) || MATERIALS[0];
    const customFx = settings2.slots?.effects?.value || {};
    let blur = id === "custom" ? Number(customFx.blur ?? preset.blur) : preset.blur;
    const opacity = id === "custom" ? Number(customFx.opacity ?? preset.opacity) : preset.opacity;
    const touch = isTouchDevice();
    if (touch && blur > 14) blur = 14;
    const modalBlur = touch ? Math.min(blur, 8) : Math.min(blur, 18);
    return {
      id: preset.id,
      blur: Math.max(0, Math.min(32, blur)),
      modalBlur,
      opacity: Math.max(0.45, Math.min(1, opacity)),
      specular: preset.specular
    };
  }
  function apply({ host, settings: settings2, stageMode, reading = false }) {
    if (!host) return { surfaceHex: "#eef4fb" };
    const { base, slots } = resolveSlots(settings2.themeId, settings2.slots);
    const mat = resolveMaterial(settings2);
    const palette = slots.palette.value;
    const accent = settings2.accent && /^#[0-9a-f]{6}$/i.test(settings2.accent) ? settings2.accent : palette.accent;
    const surfaceHex = palette.bgPage || base.surfaceHex;
    const cardBase = base.dark ? "#202c3c" : "#ffffff";
    const bgCard = mat.id === "paper" ? base.dark ? "#1b2430" : "#ffffff" : hexToRgba(cardBase, mat.opacity);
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
      mat.specular ? base.dark ? "inset 0 1px 0.5px rgba(255,255,255,0.2)" : "inset 0 1px 0.5px rgba(255,255,255,0.9)" : "none"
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

// src/theme/theme-binding.js
function createThemeBinding({ db, notify: notify2 } = {}) {
  const managedStyles = /* @__PURE__ */ new Map();
  function applyManagedRegexNote(themeId, rules = []) {
    if (!themeId || !Array.isArray(rules) || !rules.length) return;
    if (typeof window !== "undefined") {
      window.__ST_FOLIO__ = window.__ST_FOLIO__ || {};
      window.__ST_FOLIO__.managedThemeRules = {
        themeId,
        count: rules.length,
        rules: rules.map((r) => ({ name: String(r.name || "rule"), enabled: r.enabled !== false }))
      };
    }
  }
  function applyThemeCss(themeId, cssText) {
    if (typeof document === "undefined") return;
    clearManaged();
    if (!cssText || typeof cssText !== "string") return;
    if (/(?:^|[\s{;])(?:\*|html|body|button|input|select)\s*\{[^}]*!important/i.test(cssText)) {
      notify2?.("\u5DF2\u62E6\u622A\u4E3B\u9898\u5305\u4E2D\u7684\u5168\u5C40 !important \u6837\u5F0F\u4EE5\u4FDD\u62A4\u539F\u751F\u754C\u9762");
      return;
    }
    const style = document.createElement("style");
    style.id = "fl-theme-managed-css";
    style.dataset.flTheme = themeId;
    style.textContent = cssText;
    document.head.append(style);
    managedStyles.set(themeId, style);
  }
  function clearManaged() {
    for (const el of managedStyles.values()) el.remove();
    managedStyles.clear();
    if (typeof window !== "undefined" && window.__ST_FOLIO__) {
      delete window.__ST_FOLIO__.managedThemeRules;
    }
  }
  async function getCardBinding(charId) {
    if (!db || !charId) return null;
    try {
      return await db.get("charMeta", charId) || null;
    } catch {
      return null;
    }
  }
  async function saveCardBinding(charId, patch) {
    if (!db || !charId) return null;
    const prev = await getCardBinding(charId) || { id: charId };
    const next = { ...prev, ...patch, id: charId, updatedAt: Date.now() };
    await db.put("charMeta", next);
    return next;
  }
  function destroy() {
    clearManaged();
  }
  return {
    applyThemeCss,
    applyManagedRegexNote,
    clearManaged,
    getCardBinding,
    saveCardBinding,
    destroy
  };
}

// src/adapters/diag-ball.js
var DEV_QUICK_DIAG_BALL = true;
function downloadText(filename, text) {
  const blob = new Blob([text], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function isTakenByDock(el) {
  if (!el || el.parentElement !== document.body) return true;
  const s = el.style;
  if (s.getPropertyValue("display") === "none" && s.getPropertyPriority("display") === "important")
    return true;
  if (s.getPropertyValue("opacity") === "0" && s.getPropertyPriority("opacity") === "important")
    return true;
  if (s.getPropertyValue("pointer-events") === "none" && s.getPropertyPriority("pointer-events") === "important")
    return true;
  for (const attr of el.getAttributeNames?.() || []) {
    if (/^data-.*ignore$/i.test(attr)) return true;
  }
  return false;
}
function installDiagBall({ diag, onRescan, notify: notify2, signal }) {
  window.folioBuildDiagnostic = (mode = "dev") => diag.build(mode);
  if (!DEV_QUICK_DIAG_BALL || !document.body) return () => {
  };
  const ball = document.createElement("button");
  ball.type = "button";
  ball.id = "fl-diag-ball";
  ball.className = "fl-floating-ball";
  ball.title = "Folio \u8BCA\u65AD\uFF08\u5355\u51FB\u8BE6\u7EC6 / \u53CC\u51FB\u7B80\u77ED\uFF09";
  ball.setAttribute("aria-label", "Folio \u8BCA\u65AD");
  ball.textContent = "\u8BCA";
  ball.style.cssText = "position:fixed;right:14px;bottom:146px;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,0.65);background:rgba(47,116,181,0.88);color:#fff;font:600 14px/1 -apple-system,BlinkMacSystemFont,sans-serif;cursor:grab;z-index:1000002;box-shadow:0 4px 14px rgba(15,35,60,0.28);backdrop-filter:blur(10px);touch-action:none;display:flex;align-items:center;justify-content:center;padding:0;";
  const sub = document.createElement("button");
  sub.type = "button";
  sub.id = "fl-diag-refresh";
  sub.className = "fl-floating-ball-sub";
  sub.title = "\u7ACB\u5373\u5237\u65B0 Folio \u72B6\u6001";
  sub.setAttribute("aria-label", "\u5237\u65B0 Folio \u72B6\u6001");
  sub.textContent = "\u21BB";
  sub.style.cssText = "position:fixed;right:64px;bottom:152px;width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,0.6);background:rgba(32,53,80,0.8);color:#fff;font:600 15px/1 sans-serif;cursor:pointer;z-index:1000002;box-shadow:0 3px 10px rgba(15,35,60,0.22);display:flex;align-items:center;justify-content:center;padding:0;";
  document.body.append(ball, sub);
  let drag = null;
  let suppressClick = false;
  let clickTimer = 0;
  const exportDiag = (mode) => {
    const text = diag.build(mode);
    const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
    const ext = mode === "short" ? "txt" : "json";
    try {
      navigator.clipboard?.writeText?.(text).catch(() => {
      });
      downloadText(`folio-diag-${mode}-${stamp}.${ext}`, text);
      notify2?.(mode === "short" ? "\u5DF2\u5BFC\u51FA\u7B80\u77ED\u8BCA\u65AD" : "\u5DF2\u5BFC\u51FA\u8BE6\u7EC6\u8BCA\u65AD JSON");
    } catch {
      console.info("[Folio Diag]", text);
      notify2?.("\u8BCA\u65AD\u5DF2\u8F93\u51FA\u81F3\u63A7\u5236\u53F0");
    }
    diag.recordTrace("ball", "export", mode);
  };
  ball.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    if (isTakenByDock(ball)) return;
    const rect = ball.getBoundingClientRect();
    drag = { x: e.clientX, y: e.clientY, left: rect.left, top: rect.top, moved: false };
    ball.setPointerCapture?.(e.pointerId);
  });
  ball.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    drag.moved = true;
    const nx = Math.max(4, Math.min(window.innerWidth - 48, drag.left + dx));
    const ny = Math.max(4, Math.min(window.innerHeight - 48, drag.top + dy));
    ball.style.left = `${nx}px`;
    ball.style.top = `${ny}px`;
    ball.style.right = "auto";
    ball.style.bottom = "auto";
    sub.style.left = `${Math.max(4, nx - 38)}px`;
    sub.style.top = `${ny + 6}px`;
    sub.style.right = "auto";
    sub.style.bottom = "auto";
  });
  ball.addEventListener("pointerup", () => {
    if (drag?.moved) {
      suppressClick = true;
      setTimeout(() => suppressClick = false, 80);
    }
    drag = null;
  });
  ball.addEventListener("click", (e) => {
    e.stopPropagation();
    if (suppressClick) {
      suppressClick = false;
      return;
    }
    if (clickTimer) {
      clearTimeout(clickTimer);
      clickTimer = 0;
      exportDiag("short");
      return;
    }
    clickTimer = setTimeout(() => {
      clickTimer = 0;
      exportDiag("dev");
    }, 320);
  });
  sub.addEventListener("click", (e) => {
    e.stopPropagation();
    diag.recordTrace("ball", "rescan", 1);
    onRescan?.();
    notify2?.("\u5DF2\u5237\u65B0 Folio \u72B6\u6001\u4E0E\u89C2\u5BDF\u5668");
  });
  const cleanup = () => {
    clearTimeout(clickTimer);
    ball.remove();
    sub.remove();
    delete window.folioBuildDiagnostic;
  };
  signal?.addEventListener("abort", cleanup, { once: true });
  return cleanup;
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
    let blob = await new Promise(
      (resolve) => canvas.toBlob(resolve, "image/webp", quality)
    );
    if (!blob) {
      blob = await new Promise(
        (resolve) => canvas.toBlob(resolve, "image/jpeg", Math.min(0.9, quality + 0.05))
      );
    }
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
    el.textContent?.trim()
  ];
  for (const raw of candidates) {
    if (!raw) continue;
    const text = String(raw).replace(/\s+/g, " ").trim();
    if (!text || text.length > 24 || isRawDomId(text)) continue;
    return text;
  }
  return "";
}
function dockTargets(dockMeta = {}) {
  const buttons = document.querySelectorAll(
    '#top-settings-holder .drawer-icon,#top-bar button,#extensionsMenu > div, [data-folio-launcher],body > :is(button,[role="button"],.floating-button,.floatingButton)'
  );
  const checkRect = (document.body?.offsetWidth || 0) > 0;
  const entries = /* @__PURE__ */ new Map();
  for (const el of buttons) {
    const id = el.id || "";
    const cls = typeof el.className === "string" ? el.className : "";
    if (id.startsWith("fl-") || el.closest?.("#fl-host")) continue;
    if (/(?:^|_)wand_container$/i.test(id) || /(?:^|\s)[^ ]*_wand_container(?:\s|$)/i.test(cls))
      continue;
    if (!isElementVisible(el, checkRect)) continue;
    if (el.tagName !== "BUTTON" && el.querySelector?.('button, [role="button"], .interactable'))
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
    const key = id || el.closest?.(".drawer")?.id || el.title || el.getAttribute?.("aria-label") || el.textContent?.trim();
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
      }
    });
  }
  return [...entries.values()];
}
function conflicts() {
  const found = /* @__PURE__ */ new Set();
  for (const el of document.querySelectorAll('script[src*="/extensions/"]')) {
    const slug = el.src.match(/\/extensions\/(?:third-party\/)?([^/]+)/i)?.[1];
    if (slug && /(?:^|-)(?:st-mate|redbird-tools|pie-fontmanager)$/i.test(slug))
      found.add(slug);
  }
  if (find("#st-mate, #stm-root")) found.add("st-mate");
  if (find("#redbird-tools, #redbird-root")) found.add("RedBird-Tools");
  return [...found];
}
function coexistenceTargets() {
  const items = [];
  const seen = /* @__PURE__ */ new Set();
  const add = (id, moduleId, label, kind) => {
    if (seen.has(id)) return;
    seen.add(id);
    items.push({ id, moduleId, label, kind });
  };
  for (const el of document.querySelectorAll('script[src*="/extensions/"]')) {
    const slug = el.src.match(/\/extensions\/(?:third-party\/)?([^/]+)/i)?.[1];
    if (!slug) continue;
    if (/worldbook[-_]?organizer/i.test(slug)) {
      add(slug, "wo-advanced", "\u72EC\u7ACB\u4E16\u754C\u4E66\u7BA1\u7406\u6269\u5C55", "worldbook");
    } else if (/pie[-_]?fontmanager/i.test(slug)) {
      add(slug, "typography", "\u72EC\u7ACB\u5B57\u4F53\u6392\u7248\u6269\u5C55", "typography");
    } else if (/(?:^|-)st-mate$/i.test(slug)) {
      add(slug, "shell", "\u540C\u7C7B\u5916\u58F3\u5E03\u5C40\u6269\u5C55", "shell");
    } else if (/(?:^|-)redbird-tools$/i.test(slug)) {
      add(slug, "shell", "\u540C\u7C7B\u5DE5\u5177\u7BB1\u6269\u5C55", "shell");
    }
  }
  if (find("#wbo-panel, .wbo-dd-pill")) {
    add("worldbook-organizer", "wo-advanced", "\u72EC\u7ACB\u4E16\u754C\u4E66\u7BA1\u7406\u6269\u5C55", "worldbook");
  }
  return items;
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
  const pinnedIds = api.settings?.multiPaneIds || [];
  const multiTabs = pinnedIds.length && typeof window !== "undefined" && window.innerWidth < 1024 ? `<div class="fl-mp-strip fl-scroll">${pinnedIds.map((pid) => {
    const c = books.find((b) => b.id === pid);
    if (!c) return "";
    const on = c.id === current?.id;
    return btn("open:" + c.id, esc(c.name.slice(0, 6)), on ? "fl-mp-pill fl-on" : "fl-mp-pill");
  }).join("")}</div>` : "";
  return `<header class="fl-reading-bar">
    ${ib("go:1", "arrow-left", "\u8FD4\u56DE\u4E66\u67B6")}
    ${btn(
    "read:switch",
    '<span class="fl-cut">' + title + "</span>" + icon("chevron-down", 15) + '<small class="fl-cut">' + info + "</small>",
    "fl-reading-name",
    "\u5FEB\u6377\u5207\u5361 \xB7 " + (current?.name || "\u5BF9\u8BDD")
  )}
    ${ib("read:toc", "list", "\u76EE\u5F55")}${ib("pure-reading", "eye-off", "\u7EAF\u51C0\u9605\u8BFB")}${ib("wb:plot", "sparkles", "\u5267\u60C5\u7BA1\u5BB6")}${ib("read:controls", "sliders-horizontal", "\u5BF9\u8BDD\u5FEB\u6377\u63A7\u5236")}${ib("palette", "palette", "\u8C03\u8272\u76D8")}
  </header>${multiTabs}`;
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
  const current = ctx.characters?.[ctx.characterId];
  const entries = [
    ["wb:snapshot", "layers", "\u73AF\u5883\u5FEB\u7167", "\u4E00\u952E\u5207\u6362\u4E94\u5408\u4E00\u73AF\u5883"],
    ["wb:worldbook", "book-marked", "\u4E16\u754C\u4E66", "\u5206\u7EC4\u4E0E\u6279\u91CF\u5F00\u5173"],
    ["wb:preset", "sliders-horizontal", "\u9884\u8BBE\u5DE5\u4F5C\u53F0", "\u79BB\u7EBF\u7F16\u8F91\u4E0E\u64A4\u56DE"],
    ["wb:api", "plug", "API / Key \u6C60", ctx.onlineStatus === "no_connection" ? "\u672A\u8FDE\u63A5" : ctx.mainApi || "\u7BA1\u7406"],
    ["wb:persona", "blocks", "\u79EF\u6728\u4EBA\u8BBE", ctx.name1 || "\u5FAE\u8C03"],
    ["wb:plot", "sparkles", "\u5267\u60C5\u7BA1\u5BB6", "\u5BFC\u6F14\u4FA7\u804A\u4E0E\u8282\u70B9"],
    ["wb:excerpt", "notebook-pen", "\u4E66\u6458 / \u5BFC\u51FA", "\u6D77\u62A5\u4E0E TXT/EPUB"]
  ];
  return api.sheet(
    "\u5BF9\u8BDD\u5FEB\u6377\u63A7\u5236",
    (current ? line("details:" + current.avatar, icon("books") + "\u89D2\u8272\u4E0E\u5B58\u6863") : "") + entries.map(
      ([act, sign, name, status]) => line(
        act,
        icon(sign) + name,
        `<small class="fl-line-val">${esc(status)}</small>` + icon("chevron-right", 16)
      )
    ).join("") + line("dock", icon("puzzle-piece") + "\u63D2\u4EF6\u6536\u7EB3\u575E") + line("native:temp", icon("arrow-square-out") + "\u4E34\u65F6\u6536\u8D77\u5230\u539F\u751F\u9152\u9986")
  );
}
function directory(api, offset = 0) {
  const rows = api.context().chat || [];
  const chapters = offset === 0 ? parseChapters(rows) : [];
  let html = "";
  if (chapters.length) {
    html += `<div class="fl-wb-card" style="margin-bottom:8px"><small><b>\u7AE0\u8282\u76EE\u5F55</b>\uFF08\u76F4\u8BFB\u539F\u6587\u951A\u70B9\uFF09</small></div>`;
    for (const ch of chapters) {
      html += line(
        "read:jump:" + ch.floorIndex,
        `<small>#${ch.floorIndex}</small><span class="fl-cut"><b>${esc(ch.title)}</b></span>`,
        `<small class="fl-line-val">${esc(ch.subtitle || "")}</small>`
      );
    }
    html += `<hr class="fl-hr">`;
  }
  const end = Math.max(0, rows.length - offset), start = Math.max(0, end - 40);
  html += start ? line("read:toc:" + (offset + 40), "\u66F4\u65E9\u7684\u697C\u5C42", icon("caret-up")) : "";
  for (let i = start; i < end; i++) {
    const row = rows[i];
    const label = plainText(row?.mes).slice(0, 48) || "\u65E0\u6B63\u6587";
    html += line(
      "read:jump:" + i,
      "<small>#" + i + '</small><span class="fl-cut">' + esc(label) + "</span>"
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
  if (action === "qr") return api.openQrManager?.();
  if (action === "switch")
    return api.sheet(
      "\u5FEB\u6377\u5207\u5361",
      '<input class="fl-field" id="fl-quick-filter" type="search" spellcheck="false" placeholder="\u641C\u7D22\u89D2\u8272\u3001\u4F5C\u8005\u6216\u5B58\u6863" aria-label="\u641C\u7D22\u89D2\u8272"><div id="fl-quick-results">' + quickRows(api, "") + "</div>"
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
  lines: true,
  paged: true,
  pageSize: 24
};
var ranges = {
  view: [0, 3],
  stand: [0, 3],
  sort: [0, 3],
  cols: [2, 4],
  wide: [3, 8],
  radius: [0, 24],
  gap: [0, 32],
  margin: [0, 24],
  pageSize: [0, 60]
};
function preferences(stored) {
  const result = { ...defaults };
  for (const [key, fallback] of Object.entries(defaults)) {
    const n = stored?.[key];
    if (typeof fallback === "boolean" && typeof n === "boolean")
      result[key] = n;
    if (ranges[key] && Number.isInteger(n)) {
      const [min, max] = ranges[key];
      result[key] = Math.min(max, Math.max(min, n));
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
  const i = copy.indexOf(from), j = copy.indexOf(to);
  if (i >= 0 && j >= 0) copy.splice(j, 0, ...copy.splice(i, 1));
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
      const rank = new Map(custom.map((id, i) => [id, i]));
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
      (book, i) => boxes.push({ y: i * (h + gap), h, w: width, x: 0, book })
    );
  } else {
    const cols = narrow ? prefs.cols : prefs.wide;
    const space = narrow ? 10 : 18;
    const w = (width - (cols - 1) * space) / cols;
    const bottom = Array(cols).fill(0);
    books.forEach((book, i) => {
      const y = Math.min(...bottom), col = bottom.indexOf(y);
      const ratio = view === 1 ? [1, 4 / 3, 7 / 4][i % 3] : 4 / 3;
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
  for (let i = lo; i < boxes.length && boxes[i].y <= end; i++)
    if (boxes[i].y + boxes[i].h >= start) visible2.push(i);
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
function spine(book, i, state, fallback) {
  const picked = state.selected.has(book.id);
  return `<button class="fl-spine ${picked ? "fl-picked" : ""}" data-fl-book="${esc(book.id)}"
    data-act="shelf-options:${esc(book.id)}" title="${esc(book.name)} \xB7 ${esc(words(book))}"
    style="width:${spineWidth(book)}px;height:${210 - i * 17 % 28}px;--fl-cloth:${cloth[i % cloth.length]}">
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
    for (let i = 0; i < pixels.length; i += 4) {
      const [r, g, b, a] = pixels.subarray(i, i + 4);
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
function renderBox(box, i, state, fallback) {
  const node = document.createElement("div");
  node.className = "fl-bookbox";
  node.dataset.flIndex = i;
  node.style.cssText = `left:${box.x}px;top:${box.y}px;width:${box.w}px;height:${box.h}px;--fl-cover-h:${box.art || 0}px`;
  if (box.books) {
    const books = box.books.map((b, j) => spine(b, j + i * 3, state, fallback)).join("");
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
    for (const i of pending) {
      const box = renderBox(plan.boxes[i], i, state, fallback);
      const next = [...node.children].find(
        (child) => +child.dataset.flIndex > i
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
  function move2(e, { clientX: x, clientY: y }) {
    if (!active2) return;
    const { node, area, key, touch } = active2;
    if (!active2.lifted) {
      if (Math.hypot(x - active2.x, y - active2.y) < 6) return;
      if (touch) return finish(false);
      lift();
    }
    if (!e.cancelable && touch) return finish(false);
    e.preventDefault();
    const folder = key === "flFolder";
    const target = root.elementFromPoint(x, y)?.closest(folder ? "[data-fl-folder]" : "[data-fl-book]");
    const rect = area.getBoundingClientRect();
    if (folder)
      area.scrollLeft += x < rect.left + 22 ? -12 : x > rect.right - 22 ? 12 : 0;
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
        order.map((f, i) => ({ ...f, order: i })).filter(
          (f, i) => f.id !== siblings[i].id || f.order !== siblings[i].order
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
      (f, i) => icon("chevron-right", 14) + btn(
        "shelf-go:" + f.id,
        esc(f.name),
        i === path.length - 1 ? "fl-on" : ""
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
        (f, i) => `<div class="fl-row">
          ${btn("shelf-" + (assign2 ? "pick:" : "folders:") + f.id, icon("folder-tree", 18) + `<span class="fl-cut">${esc(f.name)}</span><small>${f.members.length}</small>`, "fl-grow fl-line")}
          ${assign2 ? ib("shelf-assign:" + f.id, "plus", "\u52A0\u5165\u6B64\u5206\u7C7B") : (i ? ib("shelf-up:" + f.id, "arrow-up", "\u4E0A\u79FB", 18) : "") + (i + 1 < list.length ? ib("shelf-down:" + f.id, "arrow-down", "\u4E0B\u79FB", 18) : "") + ib("shelf-edit:" + f.id, "ellipsis", "\u7BA1\u7406\u5206\u7C7B")}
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
      ) + (f ? "" : imageInput("slide", "\u6DFB\u52A0\u5C55\u793A\u53F0\u8F6E\u64AD\u56FE") + meta().slides.map((hash2, i) => item(hash2, String(i))).join(""))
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
          children(folders, id).map((item, i) => ({
            ...item,
            order: order + i,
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
    (label, i) => line(
      "shelf-" + key + ":" + i,
      (key === "view" ? icon(signs[i], 21, i === prefs[key]) : "") + label,
      i === prefs[key] ? icon("check") : ""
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
    (label, i) => btn("shelf-pref:" + key + ":" + i, label, i === p[key] ? "fl-on" : "")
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

// src/views/bookshelf/pager.js
var PAGE_SIZES = [12, 24, 36, 48, 60, 0];
function slicePage(list, page = 1, pageSize = 24) {
  const total = list.length;
  if (!pageSize || pageSize <= 0) {
    return { items: list, page: 1, totalPages: 1, total, pageSize: 0 };
  }
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.max(1, Math.min(totalPages, Number(page) || 1));
  const start = (safePage - 1) * pageSize;
  return {
    items: list.slice(start, start + pageSize),
    page: safePage,
    totalPages,
    total,
    pageSize
  };
}
function renderPager({ page, totalPages, total, pageSize }) {
  if (total <= 12 && !pageSize) return "";
  const sizeOpts = PAGE_SIZES.map(
    (s) => `<option value="${s}" ${s === pageSize ? "selected" : ""}>${s === 0 ? "\u5168\u90E8" : s + " / \u9875"}</option>`
  ).join("");
  return `<div class="fl-pager fl-row fl-between">
    <div class="fl-row" style="gap:6px">
      ${btn("shelf-page:" + Math.max(1, page - 1), "\u4E0A\u4E00\u9875", "fl-soft")}
      <span class="fl-line-val">${page} / ${totalPages}</span>
      ${btn("shelf-page:" + Math.min(totalPages, page + 1), "\u4E0B\u4E00\u9875", "fl-soft")}
    </div>
    <div class="fl-row" style="gap:6px">
      <input type="number" min="1" max="${totalPages}" data-fl-shelf="pageJump" class="fl-field fl-pager-jump" value="${esc(page)}" aria-label="\u8DF3\u8F6C\u9875\u7801">
      <select data-fl-shelf="pageSize" class="fl-field fl-pager-size" aria-label="\u6BCF\u9875\u6570\u91CF">${sizeOpts}</select>
    </div>
  </div>`;
}

// src/views/bookshelf/index.js
function search(state, books) {
  if (!state.search) return "";
  const tags = [...new Set(books.flatMap((b) => b.tags))].filter(Boolean).sort();
  return `<div class="fl-row fl-search">${icon("search")}
    <input type="search" id="fl-shelf-query" data-fl-shelf="query" spellcheck="false" aria-label="\u641C\u7D22\u89D2\u8272\u3001\u4F5C\u8005\u6216\u5B58\u6863" placeholder="\u89D2\u8272\u3001\u4F5C\u8005\u6216\u5B58\u6863" value="${esc(state.query)}">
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
    slide: 0,
    page: 1
  };
  const folders = createFolders(api, state);
  const unbind = bindDrag(api, state, folders.reorder);
  let list, pageMeta = { items: [], page: 1, totalPages: 1, total: 0, pageSize: prefs.pageSize }, cleanup, timer, busy = false;
  function results() {
    const books = api.books(), meta = folders.meta(), here = folders.current();
    const full = filterBooks(books, state, meta.custom, here);
    const size = prefs.paged ? prefs.pageSize : 0;
    pageMeta = slicePage(full, state.page, size);
    state.page = pageMeta.page;
    list = pageMeta.items;
    const classes = prefs.view !== 2 ? "" : [
      "fl-list",
      prefs.compact && "fl-compact",
      prefs.lines && "fl-lines",
      !prefs.cards && "fl-plain"
    ].filter(Boolean).join(" ");
    return stand(state, books, meta) + (state.batch ? batchBar(state, here, list) : `<div class="fl-between fl-view"><span class="fl-muted">\u5171 ${full.length} \u5F20\u89D2\u8272\u5361</span>
        <div class="fl-row" style="gap:6px">${btn("wb:wo-advanced", "\u6362\u5361\u5BF9\u6BD4", "fl-soft")}${btn("shelf-settings", icon("sliders-horizontal", 18) + "\u4E66\u67B6\u8BBE\u7F6E")}</div></div>`) + (prefs.sort === 3 && !state.batch ? "<p class='fl-muted fl-hint'>\u957F\u6309\u62D6\u52A8\u89D2\u8272\u5361\u8C03\u6574\u987A\u5E8F</p>" : "") + (list.length ? `<div class="fl-book-window ${classes}" style="--fl-radius:${prefs.radius}px;--fl-space:${prefs.gap}px;margin-inline:${prefs.view === 2 ? prefs.margin : 0}px"></div>` + (prefs.paged && full.length > 0 ? renderPager(pageMeta) : "") : `<div class="fl-card fl-col fl-muted">${!books.length ? "\u4E66\u67B6\u8FD8\u662F\u7A7A\u7684" + btn("shelf-native:import", "\u5BFC\u5165\u89D2\u8272\u5361", "fl-soft") : here && !state.query && !state.tag ? "\u5206\u7C7B\u8FD8\u6CA1\u6709\u89D2\u8272" + btn("shelf-choose", "\u4ECE\u5168\u90E8\u89D2\u8272\u4E2D\u9009\u62E9", "fl-soft") : "\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u89D2\u8272\u5361"}</div>`);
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
      state.page = 1;
      refresh();
    } else if (key === "pageSize") {
      prefs.pageSize = Number(el.value) || 0;
      prefs.paged = prefs.pageSize > 0;
      state.page = 1;
      api.save();
      scroll.scrollTop = 0;
      refresh();
    } else if (key === "pageJump") {
      const n = Math.max(1, Number(el.value) || 1);
      if (n !== state.page) {
        state.page = n;
        scroll.scrollTop = 0;
        refresh();
      }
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
      case "page":
        state.page = Math.max(1, Number(value) || 1);
        scroll.scrollTop = 0;
        refresh();
        return;
      case "search":
        state.search = !state.search;
        state.query = state.tag = "";
        state.tags = false;
        state.page = 1;
        api.draw();
        if (window.innerWidth >= 1024) root.querySelector("#fl-shelf-query")?.focus();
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

// src/views/home.js
var lastTime = (b) => {
  if (!b?.time) return "\u6682\u65E0\u8BB0\u5F55";
  const d = new Date(b.time);
  return `${d.getMonth() + 1}/${d.getDate()}`;
};
function fmtWordsShort(n) {
  if (!n) return "0";
  return n >= 1e4 ? (n / 1e4).toFixed(1) + "\u4E07" : String(n);
}
function renderHome(api, books) {
  if (!books.length) {
    return `<section class="fl-card fl-ink fl-empty fl-col">
      <h2>\u7B2C\u4E00\u672C\u6545\u4E8B</h2>
      <p>\u4ECE\u9152\u9986\u5BFC\u5165\u89D2\u8272\u5361\uFF0C\u6216\u521B\u5EFA\u4E00\u4E2A\u65B0\u89D2\u8272\u3002</p>
      ${btn("native-fallback:import", "\u5BFC\u5165\u89D2\u8272\u5361", "fl-primary") + btn("native-fallback:create", "\u65B0\u5EFA\u89D2\u8272\u5361", "fl-soft")}
    </section>`;
  }
  const i = api.state.slide % Math.min(5, books.length);
  const b = books[i];
  const heroExcerpt = extractQuote(b.quote || b.desc || "\u7FFB\u5F00\u6545\u4E8B\uFF0C\u5F00\u59CB\u5BF9\u8BDD\u3002", 150);
  const stats = [
    ["stack", b.floors == null ? "\u697C\u5C42\u5F85\u7EDF\u8BA1" : b.floors + " \u697C"],
    ["book-open", words(b)],
    ["clock", lastTime(b)]
  ];
  const totalWords = books.reduce((sum, x) => sum + (x.words || 0), 0);
  const tr = api.tracker?.summary(Date.now(), totalWords) || {
    todayMinutes: 0,
    streakDays: 0,
    monthWords: totalWords,
    last7Days: []
  };
  const maxBar = Math.max(
    1,
    ...(tr.last7Days || []).map((d) => Math.max(d.minutes, Math.round(d.words / 200)))
  );
  const quickBar = `<div class="fl-home-quick fl-row fl-scroll">
    ${btn("wb:snapshot", icon("sliders-horizontal", 16) + "\u5DE5\u4F5C\u53F0", "fl-pill-btn")}
    ${btn("wb:plot", icon("sparkles", 16) + "\u5267\u60C5\u7BA1\u5BB6", "fl-pill-btn")}
    ${btn("wb:persona", icon("user-round", 16) + "\u79EF\u6728\u4EBA\u8BBE", "fl-pill-btn")}
    ${btn("wb:excerpt", icon("notebook-pen", 16) + "\u4E66\u6458\u6253\u7801", "fl-pill-btn")}
    ${btn("wb:multi-pane", icon("columns", 16) + "\u591A\u7EBF\u5206\u5C4F", "fl-pill-btn")}
  </div>`;
  const kpis = `<div class="fl-numbers">${[
    ["go:2", "clock", "\u4ECA\u65E5\u6C89\u6D78", tr.todayMinutes, "\u5206\u949F"],
    ["go:2", "sparkles", "\u8FDE\u7EED\u966A\u4F34", tr.streakDays, "\u5929"],
    ["go:2", "book-open", "\u672C\u6708\u7D2F\u8BA1", fmtWordsShort(tr.monthWords), "\u5B57"]
  ].map(
    ([a, n, t, v, u]) => btn(
      a,
      `<span class="fl-statIcon">${icon(n, 22)}</span><span class="fl-statText"><small>${t}</small><span><b>${v}</b> ${u}</span></span>`,
      "fl-card"
    )
  ).join("")}</div>`;
  const cadence = tr.last7Days?.length ? `<section class="fl-card fl-trend">
        <div class="fl-between"><h2>\u8FD1 7 \u65E5\u5BF9\u8BDD\u8282\u594F</h2>${btn("annual", "\u5E74\u5EA6\u624B\u8D26" + arrow, "fl-blue")}</div>
        <div class="fl-plot">${tr.last7Days.map((d) => {
    const val = Math.max(d.minutes, Math.round(d.words / 200));
    const pct = val > 0 ? Math.max(12, Math.round(val / maxBar * 100)) : 6;
    return `<div class="fl-plot-col"><span class="fl-bar" style="height:${pct}%"></span><small>${esc(d.label)}</small></div>`;
  }).join("")}</div>
      </section>` : "";
  const recentRows = books.slice(0, 6).map((x) => {
    const excerpt = extractQuote(x.quote || x.desc || "", 90) || "\u6682\u65E0\u6B63\u6587\u6458\u5F55";
    return btn(
      "open:" + x.id,
      `${cover(x, "fl-recent-cover")}
         <div class="fl-recent-meta fl-grow">
           <div class="fl-between">
             <b class="fl-cut">${esc(x.name)}</b>
             <small class="fl-line-val">${esc(lastTime(x))}</small>
           </div>
           <div class="fl-between">
             <small class="fl-cut">${esc(x.file || "\u65B0\u5BF9\u8BDD")}</small>
             <small class="fl-line-val">${x.floors == null ? "\u2014" : x.floors + " \u697C"} \xB7 ${esc(words(x))}</small>
           </div>
           <p class="fl-recent-excerpt fl-cut">${esc(excerpt)}</p>
         </div>`,
      "fl-recent-item"
    );
  }).join("");
  return `<div class="fl-home fl-col">
    <section class="fl-card fl-current">
      ${cover(b, "fl-halo")}<div class="fl-panorama"></div>
      <div class="fl-between fl-herotop">
        <h2 class="fl-row"><span class="fl-blue">${icon("book-open", 24, true)}</span>\u6B63\u5728\u7EE7\u7EED\u7684\u6545\u4E8B</h2>
        <div class="fl-row fl-stepper">${books.length > 1 ? ib("slide:-1", "chevron-left", "\u4E0A\u4E00\u4F4D\u89D2\u8272", 18) + ib("slide:1", "chevron-right", "\u4E0B\u4E00\u4F4D\u89D2\u8272", 18) : ""}</div>
      </div>
      <div class="fl-story">
        ${btn("details:" + b.id, cover(b, "fl-cover fl-hero"), "fl-hardcover", b.name + " \xB7 \u67E5\u770B\u8BE6\u60C5")}
        <div class="fl-blurb">
          ${btn("details:" + b.id, esc(b.name), "fl-name fl-cut")}
          <p class="fl-cut">${esc(b.file || "\u65B0\u5BF9\u8BDD")}</p>
        </div>
        <div class="fl-badges">${stats.map(([n, t]) => `<span>${icon(n, 16)}${t}</span>`).join("")}</div>
        <p class="fl-quote">${esc(heroExcerpt)}</p>
        <div class="fl-row" style="gap:8px;flex-wrap:wrap">
          ${btn("open:" + b.id, (b.floors === 0 ? "\u5F00\u59CB\u5BF9\u8BDD" : "\u7EE7\u7EED\u5BF9\u8BDD") + icon("arrow-right", 19), "fl-primary")}
          ${btn("details:" + b.id, "\u89D2\u8272\u8BE6\u60C5", "fl-soft")}
        </div>
      </div>
    </section>
    ${quickBar}
    ${kpis}
    ${cadence}
    <section class="fl-card">
      <div class="fl-between"><h2>\u6700\u8FD1\u5728\u804A</h2>${btn("go:1", "\u67E5\u770B\u4E66\u67B6" + arrow, "fl-blue")}</div>
      <div class="fl-recent-list">${recentRows}</div>
    </section>
  </div>`;
}

// src/views/stats.js
function renderStats(api, books) {
  const counted = books.filter((b) => b.words != null).sort((a, b) => b.words - a.words);
  const totalWords = counted.reduce((total, b) => total + b.words, 0);
  const tr = api.tracker?.summary(Date.now(), totalWords) || {
    todayMinutes: 0,
    streakDays: 0,
    monthWords: totalWords
  };
  return `<div class="fl-col fl-stats-page">
    <div class="fl-numbers">${[
    ["go:1", "books", "\u4E66\u67B6\u89D2\u8272", books.length, "\u5F20"],
    ["quickFav", "star", "\u6536\u85CF\u89D2\u8272", books.filter((b) => b.fav).length, "\u5F20"],
    ["annual", "calendar-days", "\u8FDE\u7EED\u966A\u4F34", tr.streakDays, "\u5929"]
  ].map(
    ([a, n, t, v, u]) => btn(
      a,
      `<span class="fl-statIcon">${icon(n, 22)}</span><span class="fl-statText"><small>${t}</small><span><b>${v}</b> ${u}</span></span>`,
      "fl-card"
    )
  ).join("")}</div>
    <section class="fl-card">
      <div class="fl-between">
        <h2>\u5F53\u524D\u5B58\u6863\u5B57\u6570</h2>
        ${btn("annual", "\u5E74\u5EA6\u624B\u8D26", "fl-soft")}
      </div>
      <p class="fl-muted">\u6BCF\u4F4D\u89D2\u8272\u53EA\u8BA1\u5165\u5F53\u524D\u6D3B\u8DC3\u5B58\u6863\u3002\u5168\u90E8\u5206\u652F\u5408\u8BA1\u89C1\u89D2\u8272\u8BE6\u60C5\u3002</p>
      <h2 class="fl-blue fl-period">${words({ words: totalWords })}</h2>
      <div class="fl-stats-rows">${counted.slice(0, 20).map(
    (b) => line(
      "details:" + b.id,
      cover(b, "fl-round") + `<span class="fl-cut">${esc(b.name)}</span>`,
      `<span class="fl-line-val">${esc(words(b))}${b.tokens == null ? "" : " \xB7 " + b.tokens + " Token"}</span>`
    )
  ).join("") || '<p class="fl-muted">\u6682\u65E0\u5DF2\u7EDF\u8BA1\u89D2\u8272</p>'}</div>
    </section>
  </div>`;
}
function showAnnualLedger(api, books) {
  const totalWords = books.reduce((s, b) => s + (b.words || 0), 0);
  const tr = api.tracker?.summary(Date.now(), totalWords);
  const a = tr?.annualSummary || {
    year: (/* @__PURE__ */ new Date()).getFullYear(),
    activeDaysCount: 0,
    totalMinutes: 0,
    totalWords,
    peakDay: { id: "\u2014", minutes: 0, words: 0 }
  };
  api.sheet(
    `${a.year} \u5E74\u5EA6\u9605\u8BFB\u624B\u8D26`,
    `<div class="fl-col">
      <div class="fl-wb-card"><b>\u6D3B\u8DC3\u5929\u6570\uFF1A</b>${a.activeDaysCount} \u5929</div>
      <div class="fl-wb-card"><b>\u7D2F\u8BA1\u6C89\u6D78\uFF1A</b>${a.totalMinutes} \u5206\u949F</div>
      <div class="fl-wb-card"><b>\u7D2F\u8BA1\u9605\u8BFB\u5B57\u6570\uFF1A</b>${words({ words: a.totalWords })}</div>
      <div class="fl-wb-card"><b>\u6700\u6295\u5165\u7684\u4E00\u5929\uFF1A</b>${esc(a.peakDay.id)}\uFF08${a.peakDay.minutes} \u5206\u949F\uFF09</div>
      <div class="fl-wb-card"><b>\u6536\u85CF\u89D2\u8272\uFF1A</b>${books.filter((b) => b.fav).length} / ${books.length} \u5F20</div>
      ${btn("wb:excerpt", "\u53BB\u4E66\u6458\u5DE5\u574A\u5236\u4F5C\u6D77\u62A5", "fl-primary")}
    </div>`
  );
}

// src/views/profile.js
function coreTile(action, sign, label) {
  return btn(
    action,
    `<span class="fl-core-icon">${icon(sign, 24)}</span><small class="fl-cut">${label}</small>`,
    "fl-core-tile"
  );
}
function renderProfile(api) {
  const name1 = esc(api.context().name1 || "\u6211\u7684\u4EBA\u8BBE");
  return `<div class="fl-profile fl-col">
    ${btn(
    "wb:persona",
    `<span class="fl-row">${icon("user-circle", 40)}<span class="fl-col" style="gap:2px;text-align:left"><b>${name1}</b><small>\u6838\u5FC3\u5E95\u7A3F \xB7 \u70B9\u51FB\u8FDB\u5165\u79EF\u6728\u4EBA\u8BBE\u5DE5\u574A</small></span></span>${arrow}`,
    "fl-person fl-card"
  )}
    <div class="fl-row" style="gap:10px">
      ${btn("backup", icon("download", 18) + "\u5907\u4EFD\u540C\u6B65", "fl-soft fl-grow")}
      ${btn("all-notes", icon("notebook-pen", 18) + "\u5168\u90E8\u7B14\u8BB0", "fl-soft fl-grow")}
    </div>

    <h3>\u9152\u9986\u6838\u5FC3</h3>
    <section class="fl-card">
      <div class="fl-core-grid">
        ${coreTile("wb:snapshot", "layers", "\u73AF\u5883\u5FEB\u7167")}
        ${coreTile("wb:worldbook", "book-marked", "\u4E16\u754C\u4E66")}
        ${coreTile("wb:preset", "sliders-horizontal", "\u9884\u8BBE\u5DE5\u4F5C\u53F0")}
        ${coreTile("wb:api", "plug", "API/Key\u6C60")}
        ${coreTile("wb:persona", "blocks", "\u79EF\u6728\u4EBA\u8BBE")}
        ${coreTile("wb:plot", "sparkles", "\u5267\u60C5\u7BA1\u5BB6")}
        ${coreTile("read:qr", "scroll-text", "\u5FEB\u6377\u56DE\u590D")}
        ${coreTile("wb:wo-advanced", "blend", "\u7F1D\u5408\u4E0E\u5BF9\u6BD4")}
      </div>
    </section>

    <h3>\u521B\u4F5C\u4E0E\u5206\u4EAB</h3>
    <section class="fl-card fl-list-card">
      ${line("wb:excerpt", icon("notebook-pen") + "\u4E66\u6458 / \u6253\u7801\u5DE5\u574A")}
      ${line("wb:excerpt", icon("gallery-horizontal") + "\u5206\u4EAB\u6A21\u677F\u5E93")}
      ${line("pure-reading", icon("eye-off") + "\u7EAF\u51C0\u9605\u8BFB\u6A21\u5F0F")}
      ${line("wb:excerpt", icon("book-open") + "\u804A\u5929\u5BFC\u51FA\u5C0F\u8BF4 (TXT/EPUB)")}
      ${line("all-notes", icon("history") + "\u6211\u7684\u624B\u8BB0\u4E0E\u6458\u5F55")}
    </section>

    <h3>\u5916\u89C2\u4E0E\u7F8E\u5316</h3>
    <section class="fl-card fl-list-card">
      ${line("palette", icon("palette") + "\u60AC\u6D6E\u5B9E\u65F6\u8C03\u8272\u76D8")}
      ${line("palette:material", icon("droplet") + "\u6750\u8D28\u4E0E\u4E3B\u9898\u914D\u8272")}
      ${line("palette:reading", icon("book-image") + "\u9605\u8BFB\u4E3B\u9898\u4E0E\u7EB8\u7EB9")}
      ${line("palette:typography", icon("type") + "\u6392\u7248\u4E0E\u5B57\u4F53")}
      ${line("shelf-gallery", icon("images") + "\u5C01\u9762 / \u8F6E\u64AD\u56FE\u96C6")}
      ${line("palette:themes", icon("layers") + "\u4E3B\u9898\u5305\u4E0E\u4F5C\u8005\u7F72\u540D")}
    </section>

    <h3>\u6548\u7387\u4E0E\u6536\u7EB3</h3>
    <section class="fl-card fl-list-card">
      ${line("dock", icon("puzzle-piece") + "\u60AC\u6D6E\u7403\u6536\u7EB3\u575E")}
      ${line("wb:multi-pane", icon("columns") + "\u591A\u7EBF\u5206\u5C4F\u5267\u573A")}
      ${line("wb:modules", icon("settings") + "\u5185\u7F6E\u6A21\u5757\u603B\u5F00\u5173")}
      ${line("shelf-settings", icon("folder-tree") + "\u4E66\u67B6\u6574\u7406\u4E0E\u5206\u7AE0\u89C4\u5219")}
      ${line("storage", icon("stack") + "\u5B58\u50A8\u6E05\u7406\u4E0E\u8BCA\u65AD")}
      ${line("safe", icon("shield-check") + "\u5B89\u5168\u6A21\u5F0F")}
      ${line("native:temp", icon("arrow-square-out") + "\u4E00\u952E\u5207\u56DE\u539F\u751F\u9152\u9986")}
      ${line("native:off", icon("log-out") + "\u5173\u95ED Folio")}
    </section>
  </div>`;
}

// src/views/char-detail/safe-markdown.js
function formatInline(escaped) {
  return escaped.replace(/`([^`\n]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/__([^_]+)__/g, "<strong>$1</strong>").replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
}
function renderSafeMarkdown(raw) {
  if (!raw || typeof raw !== "string") return "";
  const lines = raw.replace(/\r\n?/g, "\n").split("\n");
  const out = [];
  let inList = false;
  const closeList = () => {
    if (inList) {
      out.push("</ul>");
      inList = false;
    }
  };
  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      closeList();
      continue;
    }
    if (/^(?:[-*_]\s*){3,}$/.test(trimmed)) {
      closeList();
      out.push('<hr class="fl-hr">');
      continue;
    }
    const heading = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      closeList();
      const level = Math.min(4, Math.max(3, heading[1].length + 1));
      out.push(`<h${level} class="fl-md-h">${formatInline(esc(heading[2]))}</h${level}>`);
      continue;
    }
    const quote = trimmed.match(/^>\s?(.*)$/);
    if (quote) {
      closeList();
      out.push(`<blockquote class="fl-md-q">${formatInline(esc(quote[1]))}</blockquote>`);
      continue;
    }
    const listItem = trimmed.match(/^(?:[-*+]|\d+\.)\s+(.+)$/);
    if (listItem) {
      if (!inList) {
        out.push('<ul class="fl-md-ul">');
        inList = true;
      }
      out.push(`<li>${formatInline(esc(listItem[1]))}</li>`);
      continue;
    }
    closeList();
    out.push(`<p class="fl-md-p">${formatInline(esc(trimmed))}</p>`);
  }
  closeList();
  return out.join("");
}

// src/views/char-detail/index.js
var DETAIL_TABS = [
  { id: "stats", label: "\u7EDF\u8BA1" },
  { id: "info", label: "\u4FE1\u606F" },
  { id: "journal", label: "\u624B\u8BB0" },
  { id: "notes", label: "\u7B14\u8BB0" },
  { id: "toc", label: "\u76EE\u5F55" },
  { id: "persona", label: "\u89D2\u8272" }
];
async function showCharDetails(api, id, activeTab = "info") {
  const b = api.books().find((x) => x.id === id);
  if (!b) return api.close();
  const meta = await api.db?.get("charMeta", id).catch(() => null) || { id };
  const snapshots = (await api.db?.all("snapshots").catch(() => []) || []).filter((s) => s && !s.deleted);
  const allNotes = (await api.db?.all("notes").catch(() => []) || []).filter(
    (n) => n && n.charId === id && n.kind !== "entry-lib"
  );
  const mins = api.tracker?.charMinutes(id) || 0;
  const ctx = api.context?.() || {};
  const isCurrent = ctx.characters?.[ctx.characterId]?.avatar === id;
  const chapters = isCurrent ? parseChapters(ctx.chat || []) : [];
  let bodyHtml = "";
  if (activeTab === "stats") {
    bodyHtml = `<div class="fl-wb-card">
      <div id="fl-detail-stats" data-fl-id="${esc(id)}">${detailStats(b)}</div>
      <div style="margin-top:8px"><small>\u7D2F\u8BA1\u966A\u4F34\u65F6\u957F\uFF1A<b>${mins}</b> \u5206\u949F</small></div>
    </div>`;
  } else if (activeTab === "info") {
    bodyHtml = `<div class="fl-md-wrap">${renderSafeMarkdown(b.desc || "\u4F5C\u8005\u672A\u586B\u5199\u7B80\u4ECB\u3002")}</div>
      ${b.tags.length ? `<p class="fl-muted" style="margin-top:8px">\u6807\u7B7E \xB7 ${b.tags.map(esc).join(" / ")}</p>` : ""}
      <div class="fl-wb-card" style="margin-top:12px">
        <b>\u672C\u5361\u4E13\u5C5E\u73AF\u5883\u7ED1\u5B9A</b>
        <small style="display:block;margin:2px 0 8px">\u8FDB\u5361\u81EA\u52A8\u5207\u6362\u5BF9\u5E94\u5FEB\u7167\uFF0C\u79BB\u5361\u81EA\u52A8\u8FD8\u539F\u5168\u5C40\u73AF\u5883\u3002</small>
        <select id="fl-bind-snap" class="fl-field" style="width:100%">
          <option value="">\u4E0D\u7ED1\u5B9A\uFF08\u8DDF\u968F\u5168\u5C40\uFF09</option>
          ${snapshots.map((s) => `<option value="${esc(s.id)}" ${meta.boundSnapshotId === s.id ? "selected" : ""}>${esc(s.name)}</option>`).join("")}
        </select>
      </div>`;
  } else if (activeTab === "journal") {
    bodyHtml = `<div class="fl-col" style="gap:8px">
      <div class="fl-row" style="gap:4px">
        <span>\u4E2A\u4EBA\u8BC4\u5206\uFF1A</span>
        ${[1, 2, 3, 4, 5].map((n) => btn("cd-rate:" + n, icon("star", 20, (meta.rating || 0) >= n), "fl-icon", n + " \u661F")).join("")}
      </div>
      <textarea id="fl-cd-review" class="fl-field fl-area" spellcheck="false" rows="4" placeholder="\u8BB0\u5F55\u77ED\u8BC4\u3001\u6392\u96F7\u6216\u98DF\u7528\u5FC3\u5F97\u2026">${esc(meta.review || "")}</textarea>
      ${btn("cd-save-journal", "\u4FDD\u5B58\u624B\u8BB0", "fl-primary")}
    </div>`;
  } else if (activeTab === "notes") {
    bodyHtml = allNotes.length ? allNotes.map(
      (n) => `<div class="fl-wb-card">
              <p>${esc(n.quote || "")}</p>
              ${n.text ? `<small class="fl-muted">\u6279\u6CE8\uFF1A${esc(n.text)}</small>` : ""}
              <div class="fl-row" style="margin-top:6px">
                ${btn("cd-to-excerpt:" + n.id, "\u9001\u5165\u4E66\u6458\u5DE5\u574A", "fl-soft")}
              </div>
            </div>`
    ).join("") : '<p class="fl-muted">\u6682\u65E0\u5212\u8BCD\u7B14\u8BB0\u3002\u5728\u9605\u8BFB\u9875\u5212\u9009\u6B63\u6587\u5373\u53EF\u6536\u85CF\u9AD8\u5149\u6216\u6279\u6CE8\u3002</p>';
  } else if (activeTab === "toc") {
    bodyHtml = `${line("files:" + id, icon("books") + "\u5207\u6362\u5206\u5377\u5B58\u6863")}
      <div class="fl-wb-list" style="margin-top:8px">
        ${chapters.length ? chapters.map(
      (c) => line(
        "read:jump:" + c.floorIndex,
        `<small>#${c.floorIndex}</small><span class="fl-cut">${esc(c.title)}</span>`,
        `<small class="fl-line-val">${esc(c.subtitle || "")}</small>`
      )
    ).join("") : `<p class="fl-muted">${isCurrent ? "\u672A\u5728\u5F53\u524D\u5B58\u6863\u8BC6\u522B\u5230\u7AE0\u8282\u6807\u8BB0\u3002" : "\u6253\u5F00\u8BE5\u89D2\u8272\u540E\u53EF\u81EA\u52A8\u89E3\u6790\u5206\u7AE0\u76EE\u5F55\u3002"}</p>`}
      </div>`;
  } else {
    bodyHtml = `<div class="fl-wb-card">
      <b>\u5F53\u524D\u7ED1\u5B9A\u4EBA\u8BBE\uFF1A</b>${esc(ctx.name1 || "\u672A\u8BBE\u7F6E")}
      ${meta.personaOverride ? `<p class="fl-muted" style="margin-top:4px">\u672C\u5361\u8986\u5199\uFF1A${esc(meta.personaOverride)}</p>` : ""}
      <div style="margin-top:8px">${btn("wb:persona", "\u6253\u5F00\u79EF\u6728\u4EBA\u8BBE\u5DE5\u574A", "fl-soft")}</div>
    </div>`;
  }
  api.sheet(
    b.name,
    `<div class="fl-row fl-detail">
      ${cover(b, "fl-cover")}
      <div class="fl-grow fl-col" style="gap:6px">
        <b>${esc(b.author || "\u4F5C\u8005\u672A\u586B\u5199")}</b>
        <small>${b.floors ?? "\u2014"} \u697C \xB7 ${b.words ?? "\u5F85\u7EDF\u8BA1"} \u5B57 \xB7 ${mins} \u5206\u949F</small>
        <div class="fl-row" style="gap:6px;flex-wrap:wrap">
          ${btn("open:" + id, "\u7EE7\u7EED\u5BF9\u8BDD", "fl-primary")}
          ${btn("fav:" + id, icon("star", 18, b.fav) + (b.fav ? "\u5DF2\u6536\u85CF" : "\u6536\u85CF"), "fl-soft")}
          ${btn("wb:wo-advanced", "\u6362\u5361\u5BF9\u6BD4", "fl-soft")}
        </div>
      </div>
    </div>
    <nav class="fl-cd-tabs fl-scroll">${DETAIL_TABS.map((t) => btn("cd-tab:" + t.id, t.label, activeTab === t.id ? "fl-on" : "")).join("")}</nav>
    <div class="fl-cd-body">${bodyHtml}</div>`
  );
  const modal = api.root.getElementById("fl-modal");
  if (!modal) return;
  const onChange = async (e) => {
    if (e.target.id === "fl-bind-snap" && api.db) {
      const next = { ...meta, boundSnapshotId: e.target.value, updatedAt: Date.now() };
      await api.db.put("charMeta", next);
      api.notify(e.target.value ? "\u5DF2\u7ED1\u5B9A\u672C\u5361\u4E13\u5C5E\u73AF\u5883" : "\u5DF2\u53D6\u6D88\u7ED1\u5B9A");
    }
  };
  const onClick = async (e) => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const [act, val] = el.dataset.act.split(":");
    if (act === "cd-tab") {
      e.stopPropagation();
      await showCharDetails(api, id, val);
    } else if (act === "cd-rate" && api.db) {
      e.stopPropagation();
      await api.db.put("charMeta", { ...meta, rating: Number(val), updatedAt: Date.now() });
      await showCharDetails(api, id, "journal");
    } else if (act === "cd-save-journal" && api.db) {
      e.stopPropagation();
      const review = modal.querySelector("#fl-cd-review")?.value || "";
      await api.db.put("charMeta", { ...meta, review, updatedAt: Date.now() });
      api.notify("\u624B\u8BB0\u5DF2\u4FDD\u5B58");
    } else if (act === "cd-to-excerpt") {
      e.stopPropagation();
      const note = allNotes.find((n) => n.id === val);
      api.close();
      await api.openWorkbench?.("excerpt", note?.quote || "");
    }
  };
  modal.onchange = onChange;
  const sheetEl = modal.querySelector(".fl-sheet");
  if (sheetEl) sheetEl.addEventListener("click", onClick);
}

// src/views/shell.js
var pages = ["\u9996\u9875", "\u4E66\u67B6", "\u7EDF\u8BA1", "\u6211\u7684"];
var navIcons = ["house", "library", "chart-column", "user-round"];
function links(page, mobile) {
  return `<nav class="fl-links ${mobile ? "fl-nav" : "fl-col"}">${pages.map((p, i) => btn("go:" + i, icon(navIcons[i], 23, i === page) + p, page === i ? "fl-on" : "")).join("")}</nav>`;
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
    () => renderHome(api, books),
    () => shelf.render(),
    () => renderStats(api, books),
    () => renderProfile(api)
  ][page]();
  const pins = (api.targets?.() || []).filter((t) => api.settings?.pins?.includes(t.key));
  return {
    sidebar,
    content: `<div class="fl-stage"><main class="fl-main"><header class="fl-heading fl-between"><h1>${pages[page]}</h1><div class="fl-row">${head}</div></header>
 ${pins.length ? '<div class="fl-pins fl-row fl-scroll">' + pins.map((t) => btn("launch:" + t.key, esc(t.label), "fl-soft")).join("") + "</div>" : ""}
 ${main}</main></div>${links(page, true)}${api.settings?.hide ? "" : btn("palette", icon("palette", 26), "fl-float", "\u8C03\u8272\u76D8")}`
  };
}
function showDock(api) {
  const list = api.targets?.() || [];
  const html = list.map((t) => {
    const pinned = api.settings?.pins?.includes(t.key);
    return `<div class="fl-row fl-dock-row">
        ${line("launch:" + t.key, esc(t.label))}
        ${btn("dock-rename:" + t.key, icon("square-pen", 17), "fl-icon", "\u91CD\u547D\u540D")}
        ${btn("dock-hide:" + t.key, icon("eye-off", 17), "fl-icon", "\u9690\u85CF")}
        ${btn("pin:" + t.key, icon("push-pin", 18, pinned), "fl-icon", pinned ? "\u53D6\u6D88\u56FA\u5B9A" : "\u56FA\u5B9A")}
      </div>`;
  }).join("");
  api.sheet(
    "\u63D2\u4EF6\u6536\u7EB3\u575E",
    `<div class="fl-col" style="gap:6px">
      ${html || '<p class="fl-muted">\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u53EF\u89C1\u7684\u7B2C\u4E09\u65B9\u5FEB\u6377\u5165\u53E3\u3002</p>'}
      <hr class="fl-hr">
      ${line("dock-reset-hidden", "\u6062\u590D\u5DF2\u9690\u85CF\u5165\u53E3")}
      ${line("native-fallback:extensions", "\u6253\u5F00\u9152\u9986\u539F\u751F\u6269\u5C55\u7BA1\u7406")}
    </div>`
  );
}
function showDetails(api, id) {
  return showCharDetails(api, id, "info");
}

// src/adapters/perf-engine.js
function computeDormantIndices(total, anchorIndex, windowSize) {
  const half = Math.max(4, Math.floor(windowSize / 2));
  const start = Math.max(0, anchorIndex - half);
  const end = Math.min(total - 1, anchorIndex + half);
  return { start, end };
}
function installPerfEngine({ signal, diag, onHibernate, onWake }) {
  const styleHostId = "fl-floor0-styles";
  let floor0Key = "";
  let chatObserver = null;
  let scrollTimer = 0;
  let paused = false;
  function ensureStyleHost() {
    let el = document.getElementById(styleHostId);
    if (!el) {
      el = document.createElement("style");
      el.id = styleHostId;
      document.head.append(el);
    }
    return el;
  }
  function syncFloor0Styles() {
    const floor0 = document.querySelector('#chat .mes[mesid="0"]');
    if (!floor0) return;
    const styles = floor0.querySelectorAll("style");
    if (!styles.length) return;
    const css = [...styles].map((s) => s.textContent || "").join("\n").trim();
    if (!css) return;
    const key = `${css.length}:${css.slice(0, 64)}`;
    if (key === floor0Key) return;
    floor0Key = key;
    ensureStyleHost().textContent = css;
    diag?.recordTrace("perf", "floor0-style-len", css.length);
  }
  function clearFloor0Styles() {
    floor0Key = "";
    const el = document.getElementById(styleHostId);
    if (el) el.textContent = "";
  }
  function applyWindow() {
    if (paused) return;
    const chat = document.getElementById("chat");
    if (!chat) return;
    const nodes = [...document.querySelectorAll("#chat .mes")];
    if (!nodes.length) return;
    const isMobile = window.innerWidth < 1024;
    const limit = isMobile ? 24 : 60;
    if (nodes.length <= limit) {
      for (const node of nodes) node.classList.remove("fl-mes-dormant");
      return;
    }
    const rect = chat.getBoundingClientRect();
    const midY = rect.top + rect.height / 2;
    let anchor = nodes.length - 1;
    let bestDist = Infinity;
    for (let i = 0; i < nodes.length; i++) {
      const r = nodes[i].getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - midY);
      if (d < bestDist) {
        bestDist = d;
        anchor = i;
      }
    }
    const { start, end } = computeDormantIndices(nodes.length, anchor, limit);
    let dormant = 0;
    for (let i = 0; i < nodes.length; i++) {
      const id = nodes[i].getAttribute("mesid");
      const keep = id === "0" || i >= start && i <= end;
      nodes[i].classList.toggle("fl-mes-dormant", !keep);
      if (!keep) dormant++;
    }
    diag?.recordTrace("perf", "dormant", `${dormant}/${nodes.length}`);
  }
  function scheduleWindow() {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(applyWindow, 120);
  }
  function attach() {
    syncFloor0Styles();
    applyWindow();
    const chat = document.getElementById("chat");
    if (!chat || chatObserver) return;
    chat.addEventListener("scroll", scheduleWindow, { passive: true, signal });
    if (typeof MutationObserver === "function") {
      chatObserver = new MutationObserver(() => {
        syncFloor0Styles();
        scheduleWindow();
      });
      chatObserver.observe(chat, { childList: true });
    }
  }
  function onVisibility() {
    if (document.hidden) {
      paused = true;
      clearTimeout(scrollTimer);
      onHibernate?.();
    } else {
      paused = false;
      onWake?.();
      scheduleWindow();
    }
  }
  document.addEventListener("visibilitychange", onVisibility, { signal });
  function destroy() {
    clearTimeout(scrollTimer);
    chatObserver?.disconnect();
    chatObserver = null;
    document.getElementById(styleHostId)?.remove();
    for (const node of document.querySelectorAll("#chat .mes.fl-mes-dormant")) {
      node.classList.remove("fl-mes-dormant");
    }
  }
  signal?.addEventListener("abort", destroy, { once: true });
  return { attach, applyWindow, syncFloor0Styles, clearFloor0Styles, destroy };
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
  function clamp2(a, min, max) {
    return Math.min(Math.max(a, min), max);
  }
  bind("pointermove", (e) => {
    if (!start?.float) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (!start.moved && Math.hypot(dx, dy) < 7) return;
    start.moved = true;
    host.style.setProperty(
      "--fl-left",
      clamp2(start.rect.left + dx, 4, innerWidth - 60) + "px"
    );
    host.style.setProperty(
      "--fl-top",
      clamp2(start.rect.top + dy, 4, innerHeight - 60) + "px"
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

// src/views/workbenches/worldbook/store.js
var MAX_UNDO = 15;
var DB_CONTROL_RE = /^\s*(?:\[?(?:DB|SQL|MVU|SCHEMA|TABLE|DATABASE|INITVAR|UPDATEVARIABLE|数据库|变量表|表格控制|状态表控制)\]?)/i;
var MEMORY_BOOK_RE = /(?:记忆书|记忆库|总结|摘要|memory|summary|recap|chronicle)/i;
function isDbControlEntry(entry) {
  const comment = String(entry?.comment || "").trim();
  const keys = Array.isArray(entry?.key) ? entry.key.join(" ") : String(entry?.key || "");
  return DB_CONTROL_RE.test(comment) || /^\s*(?:__db__|db_schema|mvu_control)/i.test(keys);
}
function isMemoryBook(name) {
  return MEMORY_BOOK_RE.test(String(name || ""));
}
function readExternalWboSettings(ctx) {
  const bag = ctx?.extensionSettings ?? ctx?.extension_settings ?? {};
  return bag.worldbook_organizer || null;
}
function dispatchWboEvent(name, detail = {}) {
  try {
    if (typeof window !== "undefined" && typeof CustomEvent === "function") {
      window.dispatchEvent(new CustomEvent(name, { detail }));
    }
  } catch {
  }
}
function createWorldbookStore({ db, context: context2 } = {}) {
  let meta = {
    id: "default",
    groups: [],
    assignments: {},
    aliases: {},
    globalHiddenGroupIds: [],
    editorHiddenGroupIds: [],
    showByCharName: true,
    collapseMemoryBooks: true,
    extraSaveBooks: {},
    // `${charId}::${file}` -> string[]
    entryGroups: {}
    // worldName -> { [uid]: groupName }
  };
  const undoStack = [];
  async function loadMeta() {
    const saved = await db?.get("woMeta", "default").catch(() => null);
    if (saved) meta = { ...meta, ...saved };
    const ext = readExternalWboSettings(context2?.());
    if (ext && !meta.groups.length && Array.isArray(ext.groups)) {
      meta.groups = ext.groups.map((g) => ({ ...g }));
      meta.assignments = { ...ext.assignments || {}, ...meta.assignments };
      meta.aliases = { ...ext.aliases || {}, ...meta.aliases };
    }
    return meta;
  }
  async function saveMeta(reason = "update") {
    meta.updatedAt = Date.now();
    await db?.put("woMeta", structuredClone(meta));
    dispatchWboEvent("wbo:settings-updated", { reason });
    return meta;
  }
  function pushUndo(snapshot) {
    undoStack.push(structuredClone(snapshot));
    if (undoStack.length > MAX_UNDO) undoStack.shift();
  }
  function popUndo() {
    return undoStack.pop() || null;
  }
  function displayNameFor(worldName, characters = []) {
    if (meta.aliases?.[worldName]) return meta.aliases[worldName];
    if (meta.showByCharName) {
      const owner = characters.find((c) => c?.data?.extensions?.world === worldName);
      if (owner?.name) return `${owner.name} \xB7 ${worldName}`;
    }
    return worldName;
  }
  function addGroup(name, color = "#5b89b8") {
    const clean2 = String(name || "").trim();
    if (!clean2) return null;
    const g = { id: `wg_${Date.now().toString(36)}`, name: clean2, color, collapsed: false };
    meta.groups.push(g);
    return g;
  }
  function assignBook(worldName, groupId) {
    if (!groupId) delete meta.assignments[worldName];
    else meta.assignments[worldName] = groupId;
  }
  function batchToggleEntries(entries = {}, uids = [], patch = {}) {
    const before = {};
    const changed = [];
    for (const uid of uids) {
      const key = String(uid);
      const entry = entries[key];
      if (!entry) continue;
      if (isDbControlEntry(entry)) continue;
      before[key] = structuredClone(entry);
      if (typeof patch.disable === "boolean") entry.disable = patch.disable;
      if (typeof patch.constant === "boolean") entry.constant = patch.constant;
      if (typeof patch.excludeRecursion === "boolean") entry.excludeRecursion = patch.excludeRecursion;
      if (typeof patch.preventRecursion === "boolean") entry.preventRecursion = patch.preventRecursion;
      changed.push(key);
    }
    if (changed.length) pushUndo({ type: "entries", before });
    return { changedCount: changed.length, changed, protectedSkipped: uids.length - changed.length };
  }
  function applyUndoToEntries(entries = {}) {
    const item = popUndo();
    if (!item || item.type !== "entries") return false;
    for (const [uid, prev] of Object.entries(item.before || {})) {
      entries[uid] = prev;
    }
    return true;
  }
  return {
    getMeta: () => meta,
    loadMeta,
    saveMeta,
    displayNameFor,
    addGroup,
    assignBook,
    batchToggleEntries,
    pushUndo,
    popUndo,
    applyUndoToEntries,
    undoCount: () => undoStack.length,
    isDbControlEntry,
    isMemoryBook
  };
}

// src/views/workbenches/worldbook/entries.js
function renderWorldbookEntries({
  entries = {},
  worldName = "",
  entryGroupMap = {},
  selectedUids = /* @__PURE__ */ new Set()
} = {}) {
  const list = Object.entries(entries || {});
  if (!list.length) return '<p class="fl-muted">\u5F53\u524D\u4E16\u754C\u4E66\u6682\u65E0\u6761\u76EE\u3002</p>';
  const grouped = /* @__PURE__ */ new Map();
  for (const [uid, entry] of list) {
    const group = isDbControlEntry(entry) ? "\u6570\u636E\u5E93\u63A7\u5236\u9879\uFF08\u53EA\u8BFB\u4FDD\u62A4\uFF09" : entryGroupMap?.[uid] || "\u9ED8\u8BA4\u6761\u76EE";
    const arr = grouped.get(group) || [];
    arr.push([uid, entry]);
    grouped.set(group, arr);
  }
  let html = `<div class="fl-row" style="gap:6px;flex-wrap:wrap;margin:8px 0">
    ${btn("wb-batch:green", "\u6279\u91CF\u7EFF\u706F", "fl-soft")}
    ${btn("wb-batch:blue", "\u6279\u91CF\u84DD\u706F", "fl-soft")}
    ${btn("wb-batch:on", "\u5168\u90E8\u5F00\u542F", "fl-soft")}
    ${btn("wb-batch:off", "\u5168\u90E8\u5173\u95ED", "fl-soft")}
    ${btn("wb-batch:norec", "\u5173\u9012\u5F52", "fl-soft")}
  </div>`;
  for (const [groupName, items] of grouped) {
    html += `<div class="fl-wb-group">
      <div class="fl-between" style="padding:4px 0"><small><b>${esc(groupName)}</b> (${items.length})</small></div>`;
    for (const [uid, entry] of items) {
      const locked = isDbControlEntry(entry);
      const checked = selectedUids.has(uid);
      const light = entry.constant ? "\u84DD\u706F" : "\u7EFF\u706F";
      const label = entry.comment || (Array.isArray(entry.key) ? entry.key.slice(0, 2).join(", ") : `\u6761\u76EE #${uid}`);
      html += `<div class="fl-wb-card ${entry.disable ? "fl-node-done" : ""}">
        <div class="fl-between">
          <label class="fl-row" style="gap:8px;min-width:0;cursor:${locked ? "not-allowed" : "pointer"}">
            <input type="checkbox" data-wb-uid="${esc(uid)}" ${checked ? "checked" : ""} ${locked ? "disabled" : ""}>
            <span class="fl-cut">
              <b>${esc(label)}</b>
              <small class="fl-muted"> \xB7 ${light}${locked ? " \xB7 \u53EA\u8BFB" : ""}</small>
            </span>
          </label>
          <span class="fl-line-val fl-row" style="gap:4px">
            ${locked ? '<span class="fl-pill-tag">\u4FDD\u62A4</span>' : `${btn(`wb-toggle-light:${uid}`, light, "fl-soft")}${btn(`wb-toggle-on:${uid}`, entry.disable ? "\u5DF2\u5173" : "\u5F00\u542F", entry.disable ? "fl-soft" : "fl-primary")}${btn(`wb-lib:${uid}`, "\u5B58\u5E93", "fl-soft")}`}
          </span>
        </div>
      </div>`;
    }
    html += "</div>";
  }
  return html;
}

// src/views/workbenches/worldbook/index.js
function createWorldbookWorkbench(api) {
  const store = createWorldbookStore({ db: api.db, context: api.context });
  let activeBook = "";
  let bookData = null;
  let selectedUids = /* @__PURE__ */ new Set();
  let filterGroup = "all";
  let initialized = false;
  function listWorldNames() {
    const ctx = api.context?.() || {};
    if (Array.isArray(ctx.worldNames) && ctx.worldNames.length) return ctx.worldNames;
    if (typeof document === "undefined") return [];
    return [...document.querySelector("#world_info")?.options || []].map((o) => o.textContent?.trim()).filter(Boolean);
  }
  async function fetchBook(name) {
    if (!name) return null;
    const ctx = api.context?.() || {};
    const res = await fetch("/api/worldinfo/get", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...ctx.getRequestHeaders?.() || {} },
      body: JSON.stringify({ name })
    });
    if (!res.ok) throw new Error(`\u8BFB\u53D6\u4E16\u754C\u4E66\u5931\u8D25\uFF08${res.status}\uFF09`);
    return res.json();
  }
  async function saveBook(name, data) {
    const ctx = api.context?.() || {};
    const res = await fetch("/api/worldinfo/edit", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...ctx.getRequestHeaders?.() || {} },
      body: JSON.stringify({ name, data })
    });
    if (!res.ok) throw new Error(`\u4FDD\u5B58\u4E16\u754C\u4E66\u5931\u8D25\uFF08${res.status}\uFF09`);
    dispatchWboEvent("wbo:entries-updated", { worldName: name });
  }
  async function render(container) {
    if (!initialized) {
      await store.loadMeta();
      initialized = true;
    }
    const meta = store.getMeta();
    const ctx = api.context?.() || {};
    const chars = ctx.characters || [];
    const curChar = chars[ctx.characterId];
    const saveKey = curChar ? `${curChar.avatar}::${ctx.chatId || curChar.chat || "default"}` : "";
    const extraBooks = saveKey ? meta.extraSaveBooks?.[saveKey] || [] : [];
    const names2 = listWorldNames();
    if (!activeBook && names2.length) {
      activeBook = curChar?.data?.extensions?.world || names2[0];
    }
    const normalBooks = [];
    const memoryBooks = [];
    for (const name of names2) {
      if (filterGroup !== "all" && meta.assignments[name] !== filterGroup) continue;
      if (meta.collapseMemoryBooks && store.isMemoryBook(name)) memoryBooks.push(name);
      else normalBooks.push(name);
    }
    const bookOption = (name) => `<option value="${esc(name)}" ${name === activeBook ? "selected" : ""}>${esc(store.displayNameFor(name, chars))}</option>`;
    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-between">
        <div class="fl-col" style="gap:2px">
          <b>\u4E16\u754C\u4E66\u5DE5\u4F5C\u53F0</b>
          <small>\u652F\u6301\u5206\u7EC4\u3001\u6309\u89D2\u8272\u540D\u663E\u793A\u3001\u8BB0\u5FC6\u4E66\u81EA\u52A8\u6298\u53E0\u3001DB \u63A7\u5236\u9879\u53EA\u8BFB\u4FDD\u62A4\u4E0E 15 \u6B65\u64A4\u56DE\u3002</small>
        </div>
        <span class="fl-row" style="gap:4px">
          ${btn("wb-undo", `\u64A4\u56DE(${store.undoCount()})`, "fl-soft")}
          ${btn("wb-open-adv", "\u7F1D\u5408/\u5BF9\u6BD4", "fl-primary")}
        </span>
      </div>
      <div class="fl-row fl-scroll" style="gap:6px;margin:8px 0">
        ${btn("wb-grp:all", "\u5168\u90E8", filterGroup === "all" ? "fl-primary" : "fl-soft")}
        ${meta.groups.map((g) => btn("wb-grp:" + g.id, esc(g.name), filterGroup === g.id ? "fl-primary" : "fl-soft")).join("")}
        ${btn("wb-add-grp", "+ \u5206\u7EC4", "fl-soft")}
        ${btn("wb-toggle-charname", meta.showByCharName ? "\u6309\u89D2\u8272\u540D:\u5F00" : "\u6309\u89D2\u8272\u540D:\u5173", "fl-soft")}
      </div>
      <div class="fl-row" style="gap:6px">
        <select id="fl-wb-select" class="fl-field fl-grow">
          ${normalBooks.map(bookOption).join("")}
          ${memoryBooks.length ? `<optgroup label="\u8BB0\u5FC6\u4E66\uFF08\u5DF2\u6298\u53E0 ${memoryBooks.length} \u672C\uFF09">${memoryBooks.map(bookOption).join("")}</optgroup>` : ""}
        </select>
        ${btn("wb-load", "\u8BFB\u53D6", "fl-primary")}
        ${saveKey && activeBook ? btn("wb-bind-extra", extraBooks.includes(activeBook) ? "\u53D6\u6D88\u672C\u6863\u6302\u8F7D" : "\u6302\u8F7D\u672C\u6863", "fl-soft") : ""}
      </div>
      ${extraBooks.length ? `<small class="fl-muted">\u4E00\u6863\u591A\u4E66\uFF08\u5F53\u524D\u5B58\u6863\u989D\u5916\u6302\u8F7D\uFF09\uFF1A${extraBooks.map(esc).join("\u3001")}</small>` : ""}
      <div id="fl-wb-entries" style="margin-top:10px">
        ${bookData ? renderWorldbookEntries({
      entries: bookData.entries,
      worldName: activeBook,
      entryGroupMap: meta.entryGroups?.[activeBook] || {},
      selectedUids
    }) : '<p class="fl-muted">\u70B9\u51FB\u300C\u8BFB\u53D6\u300D\u52A0\u8F7D\u5F53\u524D\u4E16\u754C\u4E66\u6761\u76EE\uFF1B\u4EA6\u53EF\u76F4\u63A5\u8FDB\u5165\u300C\u7F1D\u5408/\u5BF9\u6BD4\u300D\u6253\u5F00\u6DF1\u5EA6\u5DE5\u574A\u3002</p>'}
      </div>
    </div>`;
    container.onchange = (e) => {
      if (e.target.id === "fl-wb-select") {
        activeBook = e.target.value;
        selectedUids.clear();
        bookData = null;
      } else if (e.target.dataset?.wbUid) {
        const uid = e.target.dataset.wbUid;
        if (e.target.checked) selectedUids.add(uid);
        else selectedUids.delete(uid);
      }
    };
    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, ...rest] = el.dataset.act.split(":");
      const val = rest.join(":");
      try {
        if (act === "wb-grp") {
          filterGroup = val;
          await render(container);
        } else if (act === "wb-add-grp") {
          const name = prompt("\u8BF7\u8F93\u5165\u65B0\u4E16\u754C\u4E66\u5206\u7EC4\u540D\u79F0");
          if (name?.trim()) {
            store.addGroup(name.trim());
            await store.saveMeta("add-group");
            await render(container);
          }
        } else if (act === "wb-toggle-charname") {
          meta.showByCharName = !meta.showByCharName;
          await store.saveMeta("toggle-charname");
          await render(container);
        } else if (act === "wb-bind-extra" && saveKey && activeBook) {
          const cur = new Set(meta.extraSaveBooks[saveKey] || []);
          if (cur.has(activeBook)) cur.delete(activeBook);
          else cur.add(activeBook);
          meta.extraSaveBooks[saveKey] = [...cur];
          await store.saveMeta("extra-save-books");
          api.notify(cur.has(activeBook) ? "\u5DF2\u6302\u8F7D\u81F3\u5F53\u524D\u5B58\u6863" : "\u5DF2\u53D6\u6D88\u6302\u8F7D");
          await render(container);
        } else if (act === "wb-load" && activeBook) {
          bookData = await fetchBook(activeBook);
          selectedUids.clear();
          await render(container);
        } else if (act === "wb-open-adv") {
          await api.openLazyModule?.("wo-advanced", container);
        } else if (act === "wb-undo" && bookData) {
          if (store.applyUndoToEntries(bookData.entries)) {
            await saveBook(activeBook, bookData);
            api.notify("\u5DF2\u64A4\u56DE\u4E0A\u4E00\u6B65\u4E16\u754C\u4E66\u4FEE\u6539");
            await render(container);
          }
        } else if (act === "wb-batch" && bookData) {
          const uids = selectedUids.size ? [...selectedUids] : Object.keys(bookData.entries || {});
          const patch = val === "green" ? { constant: false } : val === "blue" ? { constant: true } : val === "on" ? { disable: false } : val === "off" ? { disable: true } : { excludeRecursion: true, preventRecursion: true };
          const res = store.batchToggleEntries(bookData.entries, uids, patch);
          if (res.changedCount > 0) {
            await saveBook(activeBook, bookData);
            api.notify(`\u5DF2\u66F4\u65B0 ${res.changedCount} \u6761${res.protectedSkipped ? `\uFF08\u5DF2\u8DF3\u8FC7 ${res.protectedSkipped} \u6761\u4FDD\u62A4\u9879\uFF09` : ""}`);
          } else {
            api.notify("\u6CA1\u6709\u53EF\u53D8\u66F4\u7684\u6761\u76EE");
          }
          await render(container);
        } else if (act === "wb-toggle-light" && bookData?.entries?.[val]) {
          store.batchToggleEntries(bookData.entries, [val], { constant: !bookData.entries[val].constant });
          await saveBook(activeBook, bookData);
          await render(container);
        } else if (act === "wb-toggle-on" && bookData?.entries?.[val]) {
          store.batchToggleEntries(bookData.entries, [val], { disable: !bookData.entries[val].disable });
          await saveBook(activeBook, bookData);
          await render(container);
        } else if (act === "wb-lib" && bookData?.entries?.[val]) {
          const entry = bookData.entries[val];
          await api.db?.put("notes", {
            id: `elib_${Date.now().toString(36)}`,
            kind: "entry-lib",
            title: entry.comment || `\u6761\u76EE #${val}`,
            text: String(entry.content || ""),
            updatedAt: Date.now()
          });
          api.notify("\u5DF2\u6536\u5165\u8DE8\u9762\u677F\u6761\u76EE\u5E93");
        }
      } catch (err) {
        api.notify(err?.message || "\u4E16\u754C\u4E66\u64CD\u4F5C\u5931\u8D25");
      }
    };
  }
  return { render, store };
}

// src/views/workbenches/preset/store.js
var MAX_UNDO2 = 15;
function createPresetStore({ db } = {}) {
  const undoStack = [];
  let drafts = [];
  let activeDraftId = "";
  async function loadDrafts() {
    const rows = await db?.all("presetDrafts") || [];
    drafts = rows.filter((r) => r && !r.deleted).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    return drafts;
  }
  function pushUndo(draft) {
    undoStack.push(structuredClone(draft));
    if (undoStack.length > MAX_UNDO2) undoStack.shift();
  }
  async function createOfflineDraft({ name = "\u79BB\u7EBF\u9884\u8BBE\u8349\u7A3F", prompts = [], raw = null } = {}) {
    const draft = {
      id: `pre_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      name: String(name || "\u79BB\u7EBF\u8349\u7A3F").slice(0, 60),
      prompts: Array.isArray(prompts) ? structuredClone(prompts) : [],
      raw: raw ? structuredClone(raw) : null,
      updatedAt: Date.now()
    };
    await db?.put("presetDrafts", draft);
    drafts.unshift(draft);
    activeDraftId = draft.id;
    return draft;
  }
  async function togglePromptEntry(draftId, identifier) {
    const draft = drafts.find((d) => d.id === draftId);
    if (!draft) return null;
    pushUndo(draft);
    draft.prompts = draft.prompts.map(
      (p) => p.identifier === identifier ? { ...p, enabled: p.enabled === false } : p
    );
    draft.updatedAt = Date.now();
    await db?.put("presetDrafts", structuredClone(draft));
    return draft;
  }
  async function updatePromptContent(draftId, identifier, content) {
    const draft = drafts.find((d) => d.id === draftId);
    if (!draft) return null;
    pushUndo(draft);
    draft.prompts = draft.prompts.map(
      (p) => p.identifier === identifier ? { ...p, content: String(content ?? "") } : p
    );
    draft.updatedAt = Date.now();
    await db?.put("presetDrafts", structuredClone(draft));
    return draft;
  }
  async function undo() {
    const prev = undoStack.pop();
    if (!prev) return null;
    const idx = drafts.findIndex((d) => d.id === prev.id);
    if (idx >= 0) drafts[idx] = prev;
    else drafts.unshift(prev);
    await db?.put("presetDrafts", structuredClone(prev));
    return prev;
  }
  async function removeDraft(id) {
    drafts = drafts.filter((d) => d.id !== id);
    await db?.delete("presetDrafts", id);
    if (activeDraftId === id) activeDraftId = drafts[0]?.id || "";
  }
  return {
    loadDrafts,
    getDrafts: () => drafts,
    getActiveDraftId: () => activeDraftId,
    setActiveDraftId: (id) => activeDraftId = id,
    createOfflineDraft,
    togglePromptEntry,
    updatePromptContent,
    undo,
    undoCount: () => undoStack.length,
    removeDraft
  };
}

// src/views/workbenches/preset/index.js
function createPresetWorkbench(api) {
  const store = createPresetStore({ db: api.db });
  let loaded = false;
  async function render(container) {
    if (!loaded) {
      await store.loadDrafts();
      loaded = true;
    }
    const drafts = store.getDrafts();
    const activeId = store.getActiveDraftId() || drafts[0]?.id || "";
    const cur = drafts.find((d) => d.id === activeId) || null;
    if (cur) store.setActiveDraftId(cur.id);
    const ctx = api.context?.() || {};
    const liveSel = typeof document !== "undefined" ? [...document.querySelectorAll("select[data-preset-manager-for]")].find(
      (el) => el.dataset.presetManagerFor === ctx.mainApi
    ) : null;
    const liveName = liveSel?.selectedOptions?.[0]?.textContent?.trim() || "\u672A\u8BFB\u53D6";
    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-between">
        <div class="fl-col" style="gap:2px">
          <b>\u9884\u8BBE\u5DE5\u4F5C\u53F0\uFF08\u79BB\u7EBF\u9694\u79BB\u7F16\u8F91\uFF09</b>
          <small>\u5F53\u524D\u5BF9\u8BDD\u9884\u8BBE\uFF1A${esc(liveName)} \xB7 \u5BFC\u5165\u548C\u7F16\u8F91\u8349\u7A3F\u4E0D\u4F1A\u5207\u8D70\u5F53\u524D\u5BF9\u8BDD\u9884\u8BBE\u3002</small>
        </div>
        ${btn("pre-undo", `\u64A4\u56DE(${store.undoCount()})`, "fl-soft")}
      </div>
      <div class="fl-row" style="gap:6px;margin:10px 0;flex-wrap:wrap">
        <input type="file" id="fl-pre-import" accept=".json" style="display:none">
        ${btn("pre-import-btn", "\u79BB\u7EBF\u5BFC\u5165 JSON", "fl-primary")}
        ${btn("pre-new", "\u65B0\u5EFA\u7A7A\u767D\u8349\u7A3F", "fl-soft")}
      </div>
      <div class="fl-row fl-scroll" style="gap:6px;margin-bottom:8px">
        ${drafts.map((d) => btn("pre-sel:" + d.id, esc(d.name), d.id === activeId ? "fl-primary" : "fl-soft")).join("") || '<small class="fl-muted">\u6682\u65E0\u79BB\u7EBF\u8349\u7A3F</small>'}
      </div>
      ${cur ? `<div class="fl-wb-card">
            <div class="fl-between">
              <b>${esc(cur.name)}</b>
              <span class="fl-row" style="gap:4px">
                ${btn("pre-export:" + cur.id, "\u5BFC\u51FA", "fl-soft")}
                ${btn("pre-del:" + cur.id, icon("x", 15), "fl-icon", "\u5220\u9664\u8349\u7A3F")}
              </span>
            </div>
            <div class="fl-wb-list" style="margin-top:8px">
              ${cur.prompts.length ? cur.prompts.slice(0, 60).map(
      (p) => `<div class="fl-between" style="padding:6px 0;border-bottom:1px solid var(--fl-border-color)">
                        <span class="fl-cut"><b>${esc(p.name || p.identifier)}</b></span>
                        ${btn("pre-tog:" + p.identifier, p.enabled === false ? "\u5DF2\u5173" : "\u5F00\u542F", p.enabled === false ? "fl-soft" : "fl-primary")}
                      </div>`
    ).join("") : '<p class="fl-muted">\u8BE5\u8349\u7A3F\u6682\u65E0\u53EF\u5207\u6362\u63D0\u793A\u8BCD\u6761\u76EE\u3002</p>'}
            </div>
          </div>` : ""}
    </div>`;
    container.onchange = async (e) => {
      if (e.target.id === "fl-pre-import") {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const json = JSON.parse(await file.text());
          const prompts = Array.isArray(json.prompts) ? json.prompts.map((p, i) => ({
            identifier: p.identifier || `p_${i}`,
            name: p.name || `\u6761\u76EE ${i + 1}`,
            enabled: p.enabled !== false,
            content: p.content || ""
          })) : [];
          await store.createOfflineDraft({
            name: file.name.replace(/\.json$/i, ""),
            prompts,
            raw: json
          });
          api.notify("\u5DF2\u79BB\u7EBF\u5BFC\u5165\u9884\u8BBE\u8349\u7A3F\uFF08\u672A\u5207\u6362\u5F53\u524D\u5BF9\u8BDD\u9884\u8BBE\uFF09");
          await render(container);
        } catch (err) {
          api.notify(err?.message || "\u5BFC\u5165\u9884\u8BBE\u5931\u8D25");
        }
      }
    };
    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, ...rest] = el.dataset.act.split(":");
      const val = rest.join(":");
      if (act === "pre-import-btn") {
        container.querySelector("#fl-pre-import")?.click();
      } else if (act === "pre-new") {
        await store.createOfflineDraft({
          name: `\u8349\u7A3F ${drafts.length + 1}`,
          prompts: [{ identifier: "main", name: "\u4E3B\u63D0\u793A\u8BCD", enabled: true, content: "" }]
        });
        await render(container);
      } else if (act === "pre-sel") {
        store.setActiveDraftId(val);
        await render(container);
      } else if (act === "pre-tog" && cur) {
        await store.togglePromptEntry(cur.id, val);
        await render(container);
      } else if (act === "pre-undo") {
        if (await store.undo()) {
          api.notify("\u5DF2\u64A4\u56DE\u4E0A\u4E00\u6B65\u9884\u8BBE\u4FEE\u6539");
          await render(container);
        }
      } else if (act === "pre-del") {
        await store.removeDraft(val);
        await render(container);
      } else if (act === "pre-export" && cur) {
        const out = JSON.stringify({ ...cur.raw || {}, name: cur.name, prompts: cur.prompts }, null, 2);
        const blob = new Blob([out], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${cur.name}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1e3);
        api.notify("\u5DF2\u5BFC\u51FA\u9884\u8BBE JSON");
      }
    };
  }
  return { render, store };
}

// src/views/workbenches/api/pool.js
function maskApiKey(key) {
  const s = String(key || "").trim();
  if (!s) return "\u672A\u586B\u5199";
  if (s.length <= 8) return "****";
  return `${s.slice(0, 4)}\u2026${s.slice(-4)}`;
}
function createApiPool({ db, settings: settings2, save, context: context2 } = {}) {
  let profiles = [];
  async function load() {
    const rows = await db?.all("apiPool") || [];
    profiles = rows.filter((r) => r && !r.deleted).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    return profiles;
  }
  async function upsert(input) {
    const now = Date.now();
    const rec = {
      id: input.id || `api_${now.toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      name: String(input.name || "\u672A\u547D\u540D\u6E20\u9053").slice(0, 50),
      provider: String(input.provider || "openai").slice(0, 32),
      endpoint: String(input.endpoint || "").trim(),
      model: String(input.model || "").trim(),
      apiKey: String(input.apiKey || "").trim(),
      note: String(input.note || "").slice(0, 80),
      status: input.status || "unknown",
      // unknown | ok | error
      lastChecked: input.lastChecked || 0,
      updatedAt: now
    };
    await db?.put("apiPool", rec);
    const idx = profiles.findIndex((p) => p.id === rec.id);
    if (idx >= 0) profiles[idx] = rec;
    else profiles.unshift(rec);
    return rec;
  }
  async function remove(id) {
    profiles = profiles.filter((p) => p.id !== id);
    await db?.delete("apiPool", id);
    if (settings2?.api?.activeProfileId === id) {
      delete settings2.api.activeProfileId;
      save?.();
    }
  }
  async function checkHealth(id, fetchFn = globalThis.fetch) {
    const rec = profiles.find((p) => p.id === id);
    if (!rec) throw new Error("\u672A\u627E\u5230\u6E20\u9053\u914D\u7F6E");
    const base = rec.endpoint.replace(/\/+$/, "");
    if (!base) {
      rec.status = "error";
      rec.lastChecked = Date.now();
      await db?.put("apiPool", rec);
      return { ok: false, message: "\u8BF7\u5148\u586B\u5199 API \u5730\u5740" };
    }
    const controller2 = new AbortController();
    const timer = setTimeout(() => controller2.abort(), 8e3);
    try {
      const url = base.endsWith("/models") ? base : `${base}/models`;
      const headers = rec.apiKey ? { Authorization: `Bearer ${rec.apiKey}` } : {};
      const res = await fetchFn(url, { method: "GET", headers, signal: controller2.signal });
      rec.status = res.ok ? "ok" : "error";
      rec.lastChecked = Date.now();
      await db?.put("apiPool", rec);
      return { ok: res.ok, status: res.status, message: res.ok ? "\u8FDE\u63A5\u6B63\u5E38" : `HTTP ${res.status}` };
    } catch (err) {
      rec.status = "error";
      rec.lastChecked = Date.now();
      await db?.put("apiPool", rec);
      return { ok: false, message: err?.name === "AbortError" ? "\u6D4B\u6D3B\u8D85\u65F6" : "\u7F51\u7EDC\u4E0D\u53EF\u8FBE" };
    } finally {
      clearTimeout(timer);
    }
  }
  function applyToHost(id) {
    const rec = profiles.find((p) => p.id === id);
    if (!rec) return false;
    if (settings2) {
      settings2.api = { ...settings2.api || {}, activeProfileId: rec.id, activeKeyId: rec.id };
      save?.();
    }
    const ctx = context2?.();
    if (ctx && rec.model) {
      if (ctx.chatCompletionSettings && "custom_model" in ctx.chatCompletionSettings) {
        ctx.chatCompletionSettings.custom_model = rec.model;
      }
      if (typeof window !== "undefined" && window.__TAURI_RUNNING__) {
        ctx.modelTarget = rec.model;
      }
    }
    return true;
  }
  function failoverNext(currentId) {
    const cur = profiles.find((p) => p.id === currentId);
    const sameProvider = profiles.filter((p) => !cur || p.provider === cur.provider);
    const candidates = sameProvider.filter((p) => p.id !== currentId && p.status !== "error");
    const next = candidates[0] || sameProvider.find((p) => p.id !== currentId) || null;
    if (next) applyToHost(next.id);
    return next;
  }
  return {
    load,
    list: () => profiles,
    upsert,
    remove,
    checkHealth,
    applyToHost,
    failoverNext,
    maskApiKey
  };
}

// src/views/workbenches/api/index.js
function createApiWorkbench(api) {
  const pool = createApiPool({
    db: api.db,
    settings: api.settings,
    save: api.save,
    context: api.context
  });
  let loaded = false;
  async function render(container) {
    if (!loaded) {
      await pool.load();
      loaded = true;
    }
    const list = pool.list();
    const activeId = api.settings?.api?.activeProfileId || "";
    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-col" style="gap:2px">
        <b>API \u6E20\u9053\u4E0E\u591A Key \u6C60</b>
        <small>\u7BA1\u7406\u5907\u7528 Key\u3001\u5907\u6CE8\u7528\u9014\u3001\u4E00\u952E\u6D4B\u6D3B\u4E0E\u9650\u989D\u5FEB\u901F\u987A\u5EF6\u5207\u6362\u3002</small>
      </div>
      <div class="fl-col" style="gap:6px;margin:10px 0">
        <div class="fl-row" style="gap:6px">
          <input type="text" id="fl-api-name" class="fl-field fl-grow" spellcheck="false" placeholder="\u540D\u79F0\uFF08\u5982\uFF1A\u4E3B\u7AD9 Key-1\uFF09">
          <input type="text" id="fl-api-provider" class="fl-field" style="width:110px" spellcheck="false" placeholder="\u6E20\u9053">
        </div>
        <input type="text" id="fl-api-endpoint" class="fl-field" spellcheck="false" placeholder="API \u5730\u5740\uFF08\u5982 https://api.example.com/v1\uFF09">
        <div class="fl-row" style="gap:6px">
          <input type="text" id="fl-api-model" class="fl-field fl-grow" spellcheck="false" placeholder="\u6A21\u578B\u540D">
          <input type="password" id="fl-api-key" class="fl-field fl-grow" spellcheck="false" placeholder="API Key">
        </div>
        <div class="fl-row" style="gap:6px">
          <input type="text" id="fl-api-note" class="fl-field fl-grow" spellcheck="false" placeholder="\u7528\u9014\u5907\u6CE8\uFF08\u53EF\u9009\uFF09">
          ${btn("api-add", "\u6DFB\u52A0\u5230\u6C60", "fl-primary")}
        </div>
      </div>
      <div class="fl-wb-list">${list.map((p) => {
      const dot = p.status === "ok" ? "\u25CF \u6B63\u5E38" : p.status === "error" ? "\u25CF \u5F02\u5E38" : "\u25CB \u672A\u6D4B";
      const isActive = p.id === activeId;
      return `<div class="fl-wb-card ${isActive ? "fl-wb-active" : ""}">
              <div class="fl-between">
                <div class="fl-col" style="gap:2px;min-width:0">
                  <b>${esc(p.name)} <small>${esc(dot)}</small>${isActive ? ' <span class="fl-pill-tag">\u5F53\u524D</span>' : ""}</b>
                  <small class="fl-cut">${esc(p.provider)} \xB7 ${esc(p.model || "\u9ED8\u8BA4\u6A21\u578B")} \xB7 ${esc(maskApiKey(p.apiKey))}</small>
                  ${p.note ? `<small class="fl-muted">${esc(p.note)}</small>` : ""}
                </div>
                <span class="fl-line-val fl-row" style="gap:4px">
                  ${btn("api-test:" + p.id, "\u6D4B\u6D3B", "fl-soft")}
                  ${btn("api-use:" + p.id, "\u542F\u7528", isActive ? "fl-soft" : "fl-primary")}
                  ${btn("api-fail:" + p.id, "\u987A\u5EF6", "fl-soft")}
                  ${btn("api-del:" + p.id, icon("x", 15), "fl-icon", "\u5220\u9664")}
                </span>
              </div>
            </div>`;
    }).join("") || '<p class="fl-muted">\u6682\u65E0 Key \u914D\u7F6E\uFF0C\u6DFB\u52A0\u540E\u53EF\u4E00\u952E\u6D4B\u6D3B\u4E0E\u6545\u969C\u987A\u5EF6\u3002</p>'}</div>
    </div>`;
    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, id] = el.dataset.act.split(":");
      try {
        if (act === "api-add") {
          const name = container.querySelector("#fl-api-name")?.value?.trim();
          const provider = container.querySelector("#fl-api-provider")?.value?.trim() || "openai";
          const endpoint = container.querySelector("#fl-api-endpoint")?.value?.trim();
          const model = container.querySelector("#fl-api-model")?.value?.trim();
          const apiKey = container.querySelector("#fl-api-key")?.value?.trim();
          const note = container.querySelector("#fl-api-note")?.value?.trim();
          if (!name) return api.notify("\u8BF7\u586B\u5199\u6E20\u9053\u540D\u79F0");
          await pool.upsert({ name, provider, endpoint, model, apiKey, note });
          api.notify("\u5DF2\u6DFB\u52A0\u5230 API Key \u6C60");
          await render(container);
        } else if (act === "api-test") {
          api.notify("\u6B63\u5728\u6D4B\u6D3B\u2026");
          const res = await pool.checkHealth(id);
          api.notify(res.message);
          await render(container);
        } else if (act === "api-use") {
          pool.applyToHost(id);
          api.notify("\u5DF2\u5207\u6362\u5F53\u524D API \u6E20\u9053\u914D\u7F6E");
          await render(container);
        } else if (act === "api-fail") {
          const next = pool.failoverNext(id);
          api.notify(next ? `\u5DF2\u987A\u5EF6\u5207\u6362\u81F3\uFF1A${next.name}` : "\u540C\u6E20\u9053\u4E0B\u6682\u65E0\u5176\u4ED6\u53EF\u7528 Key");
          await render(container);
        } else if (act === "api-del") {
          await pool.remove(id);
          await render(container);
        }
      } catch (err) {
        api.notify(err?.message || "\u64CD\u4F5C\u5931\u8D25");
      }
    };
  }
  return { render, pool };
}

// src/views/workbenches/persona/assembler.js
function assemblePersona({
  baseText = "",
  snippets = [],
  enabledIds = [],
  cardOverride = ""
} = {}) {
  const enabledSet = new Set(enabledIds || []);
  const blocks = [];
  const base = String(baseText ?? "").trim();
  if (base) blocks.push(base);
  const selectedSnippets = (snippets || []).filter(
    (s) => s && !s.deleted && enabledSet.has(s.id) && String(s.text || "").trim()
  );
  if (selectedSnippets.length) {
    blocks.push(
      selectedSnippets.map((s) => s.label ? `\u3010${s.label}\u3011${s.text.trim()}` : s.text.trim()).join("\n")
    );
  }
  const override = String(cardOverride ?? "").trim();
  if (override) {
    blocks.push(`\u3010\u672C\u5361\u8865\u5145\u3011${override}`);
  }
  return {
    fullText: blocks.join("\n\n"),
    deltaText: [
      ...selectedSnippets.map((s) => s.label ? `\u3010${s.label}\u3011${s.text.trim()}` : s.text.trim()),
      ...override ? [`\u3010\u672C\u5361\u8865\u5145\u3011${override}`] : []
    ].join("\n"),
    snippetCount: selectedSnippets.length,
    hasOverride: Boolean(override)
  };
}
function injectPersonaDelta(ctx, deltaText) {
  if (typeof ctx?.setExtensionPrompt === "function") {
    ctx.setExtensionPrompt(
      "st_folio_persona_blocks",
      deltaText ? `[\u4EBA\u8BBE\u79EF\u6728\u8865\u5145]
${deltaText}` : "",
      1,
      2,
      false,
      0
    );
    return Boolean(deltaText);
  }
  return false;
}

// src/views/workbenches/persona/index.js
function createPersonaWorkbench(api) {
  let snippets = [];
  let loaded = false;
  async function loadSnippets() {
    const rows = await api.db?.all("personaSnippets") || [];
    snippets = rows.filter((r) => r && !r.deleted);
    loaded = true;
  }
  async function syncPrompt() {
    if (!loaded) await loadSnippets();
    const ctx = api.context?.() || {};
    const card = ctx.characters?.[ctx.characterId];
    const meta = card && api.db ? await api.db.get("charMeta", card.avatar) : null;
    const enabledIds = api.settings?.persona?.enabledIds || [];
    const baseText = api.settings?.persona?.baseText || "";
    const result = assemblePersona({
      baseText,
      snippets,
      enabledIds,
      cardOverride: meta?.personaOverride || ""
    });
    injectPersonaDelta(ctx, result.deltaText);
    return result;
  }
  async function render(container) {
    if (!loaded) await loadSnippets();
    const ctx = api.context?.() || {};
    const card = ctx.characters?.[ctx.characterId];
    const meta = card && api.db ? await api.db.get("charMeta", card.avatar) : null;
    const pCfg = api.settings.persona ??= { baseText: "", enabledIds: [] };
    const enabledSet = new Set(pCfg.enabledIds || []);
    const assembled = assemblePersona({
      baseText: pCfg.baseText || "",
      snippets,
      enabledIds: pCfg.enabledIds || [],
      cardOverride: meta?.personaOverride || ""
    });
    injectPersonaDelta(ctx, assembled.deltaText);
    container.innerHTML = `<div class="fl-wb-section">
      <div class="fl-col" style="gap:2px">
        <b>\u79EF\u6728\u5F0F\u4EBA\u8BBE\u5DE5\u574A</b>
        <small>\u6838\u5FC3\u5E95\u7A3F + \u5E38\u7528\u8BCD\u6761\u79EF\u6728 + \u5355\u5361\u4E00\u53E5\u8BDD\u8986\u5199\uFF0C\u4E0D\u6C61\u67D3\u539F\u5E95\u7A3F\u3001\u4E0D\u5806\u79EF\u5197\u4F59\u4EBA\u8BBE\u3002</small>
      </div>
      <div class="fl-col" style="gap:6px;margin-top:10px">
        <label><small><b>1. \u6838\u5FC3\u5E95\u7A3F</b>\uFF08\u5F53\u524D\u79F0\u547C\uFF1A${esc(ctx.name1 || "\u672A\u8BBE\u7F6E")}\uFF09</small></label>
        <textarea id="fl-per-base" class="fl-field fl-area" spellcheck="false" rows="3" placeholder="\u5199\u4E0B\u5C11\u91CF\u7A33\u5B9A\u7684\u57FA\u7840\u8EAB\u4EFD\u8BBE\u5B9A">${esc(pCfg.baseText || "")}</textarea>
      </div>
      <div class="fl-col" style="gap:6px;margin-top:10px">
        <label><small><b>2. \u5E38\u7528\u8BCD\u6761\u79EF\u6728\u5E93</b>\uFF08\u70B9\u51FB\u5F00\u5173\u5373\u65F6\u62FC\u88C5\uFF09</small></label>
        <div class="fl-row" style="gap:6px">
          <input type="text" id="fl-snip-label" class="fl-field" style="width:120px" spellcheck="false" placeholder="\u8BCD\u6761\u540D">
          <input type="text" id="fl-snip-text" class="fl-field fl-grow" spellcheck="false" placeholder="\u8BBE\u5B9A\u5185\u5BB9\uFF08\u5982\uFF1A\u5FAE\u52A8\u4F5C\u3001\u996E\u98DF\u504F\u597D\u3001\u53E4\u98CE\u793C\u4EEA\uFF09">
          ${btn("per-add-snip", "\u6DFB\u52A0", "fl-primary")}
        </div>
        <div class="fl-wb-list">${snippets.map((s) => {
      const on = enabledSet.has(s.id);
      return `<div class="fl-wb-card ${on ? "fl-wb-active" : ""}">
                <div class="fl-between">
                  <span class="fl-cut"><b>${esc(s.label)}</b> <small class="fl-muted">${esc(s.text)}</small></span>
                  <span class="fl-line-val fl-row" style="gap:4px">
                    ${btn("per-tog:" + s.id, on ? "\u5DF2\u542F\u7528" : "\u505C\u7528", on ? "fl-primary" : "fl-soft")}
                    ${btn("per-del:" + s.id, icon("x", 15), "fl-icon", "\u5220\u9664\u8BCD\u6761")}
                  </span>
                </div>
              </div>`;
    }).join("") || '<p class="fl-muted">\u6682\u65E0\u5E38\u7528\u8BCD\u6761\uFF0C\u6DFB\u52A0\u540E\u53EF\u50CF\u642D\u79EF\u6728\u4E00\u6837\u81EA\u7531\u5F00\u5173\u7EC4\u5408\u3002</p>'}</div>
      </div>
      <div class="fl-col" style="gap:6px;margin-top:10px">
        <label><small><b>3. \u672C\u5361\u4E00\u53E5\u8BDD\u5C40\u90E8\u8986\u5199</b>${card ? `\uFF08${esc(card.name)}\uFF09` : "\uFF08\u6253\u5F00\u89D2\u8272\u540E\u81EA\u52A8\u7ED1\u5361\uFF09"}</small></label>
        <input type="text" id="fl-per-override" class="fl-field" spellcheck="false" value="${esc(meta?.personaOverride || "")}" placeholder="\u4EC5\u5728\u672C\u5361\u751F\u6548\u7684\u4E00\u53E5\u8BDD\u5FAE\u8C03" ${card ? "" : "disabled"}>
      </div>
      <div class="fl-wb-card" style="margin-top:10px">
        <small><b>\u62FC\u88C5\u9884\u89C8</b>\uFF08\u5DF2\u9009 ${assembled.snippetCount} \u6761\u79EF\u6728${assembled.hasOverride ? " + \u5355\u5361\u8986\u5199" : ""}\uFF09</small>
        <p class="fl-muted" style="white-space:pre-wrap;margin-top:4px">${esc(assembled.fullText || "\uFF08\u4E3A\u7A7A\uFF09")}</p>
      </div>
    </div>`;
    container.onchange = async (e) => {
      if (e.target.id === "fl-per-base") {
        pCfg.baseText = e.target.value;
        api.save();
        await render(container);
      } else if (e.target.id === "fl-per-override" && card && api.db) {
        const prev = await api.db.get("charMeta", card.avatar) || { id: card.avatar };
        await api.db.put("charMeta", { ...prev, personaOverride: e.target.value, updatedAt: Date.now() });
        api.notify("\u5DF2\u4FDD\u5B58\u672C\u5361\u4EBA\u8BBE\u8986\u5199");
        await render(container);
      }
    };
    container.onclick = async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, id] = el.dataset.act.split(":");
      if (act === "per-add-snip") {
        const label = container.querySelector("#fl-snip-label")?.value?.trim();
        const text = container.querySelector("#fl-snip-text")?.value?.trim();
        if (!label || !text) return api.notify("\u8BF7\u586B\u5199\u8BCD\u6761\u540D\u4E0E\u5185\u5BB9");
        const rec = { id: `snip_${Date.now().toString(36)}`, label, text, updatedAt: Date.now() };
        await api.db?.put("personaSnippets", rec);
        snippets.push(rec);
        pCfg.enabledIds = [.../* @__PURE__ */ new Set([...pCfg.enabledIds || [], rec.id])];
        api.save();
        await render(container);
      } else if (act === "per-tog") {
        const set = new Set(pCfg.enabledIds || []);
        if (set.has(id)) set.delete(id);
        else set.add(id);
        pCfg.enabledIds = [...set];
        api.save();
        await render(container);
      } else if (act === "per-del") {
        snippets = snippets.filter((s) => s.id !== id);
        pCfg.enabledIds = (pCfg.enabledIds || []).filter((x) => x !== id);
        await api.db?.delete("personaSnippets", id);
        api.save();
        await render(container);
      }
    };
  }
  return { render, syncPrompt };
}

// src/views/workbenches/entry-library/index.js
async function renderEntryLibrary(container, api) {
  const db = api.db;
  const rows = (await db?.all("notes") || []).filter((r) => r?.kind === "entry-lib" && !r.deleted);
  container.innerHTML = `<div class="fl-wb-section">
    <div class="fl-col" style="gap:2px">
      <b>\u8DE8\u9762\u677F\u6761\u76EE\u5E93</b>
      <small>\u6536\u85CF\u9AD8\u9891\u8BBE\u5B9A\u7247\u6BB5\uFF0C\u968F\u65F6\u590D\u5236\u5230\u4E16\u754C\u4E66\u6216\u9884\u8BBE\u8349\u7A3F\u4E2D\u590D\u7528\u3002</small>
    </div>
    <div class="fl-col" style="gap:6px;margin-top:10px">
      <input type="text" id="fl-elib-title" class="fl-field" spellcheck="false" placeholder="\u6761\u76EE\u6807\u9898\uFF08\u5982\uFF1A\u9632\u50B2\u5A07\u5E95\u7EBF / \u53E4\u98CE\u79F0\u8C13\uFF09">
      <textarea id="fl-elib-body" class="fl-field fl-area" spellcheck="false" rows="3" placeholder="\u6761\u76EE\u6B63\u6587\u5185\u5BB9"></textarea>
      ${btn("elib-add", "\u4FDD\u5B58\u5230\u6761\u76EE\u5E93", "fl-primary")}
    </div>
    <div class="fl-wb-list">${rows.map(
    (r) => `<div class="fl-wb-card">
        <div class="fl-between">
          <b>${esc(r.title || "\u672A\u547D\u540D\u6761\u76EE")}</b>
          <span class="fl-row" style="gap:4px">
            ${btn("elib-copy:" + r.id, "\u590D\u5236", "fl-soft")}
            ${btn("elib-del:" + r.id, icon("x", 15), "fl-icon", "\u5220\u9664\u6761\u76EE")}
          </span>
        </div>
        <p class="fl-muted" style="margin-top:4px;white-space:pre-wrap">${esc(String(r.text || "").slice(0, 240))}</p>
      </div>`
  ).join("") || '<p class="fl-muted">\u6682\u65E0\u6536\u85CF\u6761\u76EE\u3002</p>'}</div>
  </div>`;
  container.onclick = async (e) => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const [act, id] = el.dataset.act.split(":");
    if (act === "elib-add") {
      const title = container.querySelector("#fl-elib-title")?.value?.trim();
      const text = container.querySelector("#fl-elib-body")?.value?.trim();
      if (!title || !text) return api.notify("\u8BF7\u586B\u5199\u6807\u9898\u4E0E\u6B63\u6587");
      await db?.put("notes", {
        id: `elib_${Date.now().toString(36)}`,
        kind: "entry-lib",
        title,
        text,
        updatedAt: Date.now()
      });
      api.notify("\u5DF2\u4FDD\u5B58\u5230\u6761\u76EE\u5E93");
      await renderEntryLibrary(container, api);
    } else if (act === "elib-copy") {
      const item = rows.find((r) => r.id === id);
      if (item) {
        await navigator.clipboard?.writeText?.(item.text).catch(() => {
        });
        api.notify("\u5DF2\u590D\u5236\u6761\u76EE\u5185\u5BB9");
      }
    } else if (act === "elib-del") {
      await db?.delete("notes", id);
      await renderEntryLibrary(container, api);
    }
  };
}

// src/views/workbenches/modules-panel.js
function renderModulesPanel(container, api) {
  const modules = api.registry?.list() || [];
  const coex = coexistenceTargets();
  const prefs = api.settings.coexistence ??= {};
  const modRows = modules.map(
    (m) => `<div class="fl-wb-card">
      <div class="fl-between">
        <div class="fl-col" style="gap:2px;min-width:0">
          <b>${esc(m.name)} ${m.loaded ? '<span class="fl-pill-tag">\u5DF2\u52A0\u8F7D</span>' : '<span class="fl-muted" style="font-size:11px">\u672A\u52A0\u8F7D</span>'}</b>
          <small>${esc(m.desc)}</small>
        </div>
        <span class="fl-line-val">
          ${btn("mod-toggle:" + m.id, icon(m.enabled ? "toggle-right" : "toggle-left", 28), "fl-icon", m.enabled ? "\u505C\u7528\u6A21\u5757" : "\u542F\u7528\u6A21\u5757")}
        </span>
      </div>
    </div>`
  ).join("");
  const coexRows = coex.length ? coex.map((c) => {
    const mode = prefs[c.id] || "yield";
    return `<div class="fl-wb-card">
            <div class="fl-between">
              <div class="fl-col" style="gap:2px">
                <b>${esc(c.label)}</b>
                <small>\u68C0\u6D4B\u5230\u540C\u7C7B\u6269\u5C55\u5DF2\u542F\u7528\uFF0C\u8BF7\u9009\u62E9\u534F\u4F5C\u65B9\u5F0F\u3002</small>
              </div>
              <span class="fl-row" style="gap:4px">
                ${btn("coex:" + c.id + ":takeover", "\u7531 Folio \u63A5\u7BA1", mode === "takeover" ? "fl-primary" : "fl-soft")}
                ${btn("coex:" + c.id + ":yield", "\u81EA\u52A8\u9000\u8BA9", mode === "yield" ? "fl-primary" : "fl-soft")}
              </span>
            </div>
          </div>`;
  }).join("") : '<p class="fl-muted">\u672A\u68C0\u6D4B\u5230\u91CD\u53E0\u6216\u51B2\u7A81\u7684\u72EC\u7ACB\u6269\u5C55\u3002</p>';
  container.innerHTML = `<div class="fl-wb-section">
    <div class="fl-between">
      <div class="fl-col" style="gap:2px">
        <b>\u5185\u7F6E\u6A21\u5757\u603B\u5F00\u5173</b>
        <small>\u5173\u95ED\u7684\u6A21\u5757\u96F6\u9884\u52A0\u8F7D\u3001\u96F6\u754C\u9762\u6CE8\u5165\u3001\u96F6\u5E38\u9A7B\u76D1\u542C\u3002</small>
      </div>
      ${btn("mod-gc", "\u91CA\u653E\u7F13\u5B58", "fl-soft")}
    </div>
    <div class="fl-wb-list">${modRows}</div>
    <hr class="fl-hr">
    <b>\u5916\u90E8\u6269\u5C55\u5171\u5B58\u63A2\u6D4B</b>
    <div class="fl-wb-list">${coexRows}</div>
  </div>`;
  container.onclick = (e) => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const [act, a, b] = el.dataset.act.split(":");
    if (act === "mod-toggle") {
      const cur = api.registry.isEnabled(a);
      api.registry.setEnabled(a, !cur);
      api.notify(!cur ? "\u5DF2\u542F\u7528\u6A21\u5757\uFF08\u6309\u9700\u52A0\u8F7D\uFF09" : "\u5DF2\u505C\u7528\u6A21\u5757\u5E76\u5378\u8F7D\u76D1\u542C");
      renderModulesPanel(container, api);
    } else if (act === "mod-gc") {
      const n = api.registry.releaseAllCaches();
      api.notify(`\u5DF2\u91CA\u653E ${n} \u4E2A\u6A21\u5757\u7684\u4E34\u65F6\u7F13\u5B58`);
    } else if (act === "coex") {
      prefs[a] = b;
      api.save();
      api.notify(b === "takeover" ? "\u5DF2\u8BBE\u4E3A\u7531 Folio \u63A5\u7BA1" : "\u5DF2\u8BBE\u4E3A Folio \u81EA\u52A8\u9000\u8BA9");
      renderModulesPanel(container, api);
    }
  };
}

// src/views/workbenches/drawer-host.js
var TABS = [
  { id: "snapshot", label: "\u73AF\u5883\u5FEB\u7167", nativeKey: "" },
  { id: "worldbook", label: "\u4E16\u754C\u4E66", nativeKey: "world" },
  { id: "preset", label: "\u9884\u8BBE", nativeKey: "preset" },
  { id: "api", label: "API/Key\u6C60", nativeKey: "api" },
  { id: "persona", label: "\u79EF\u6728\u4EBA\u8BBE", nativeKey: "persona" },
  { id: "plot", label: "\u5267\u60C5\u7BA1\u5BB6", nativeKey: "" },
  { id: "entry-lib", label: "\u6761\u76EE\u5E93", nativeKey: "" }
];
function createWorkbenchHost(api) {
  let openTab = "";
  let docked = false;
  let hostEl = null;
  const wbWorldbook = createWorldbookWorkbench(api);
  const wbPreset = createPresetWorkbench(api);
  const wbApi = createApiWorkbench(api);
  const wbPersona = createPersonaWorkbench(api);
  function ensureHost() {
    if (!hostEl) {
      hostEl = api.root.getElementById("fl-workbench-host");
      if (!hostEl) {
        hostEl = document.createElement("div");
        hostEl.id = "fl-workbench-host";
        api.root.querySelector(".fl-body")?.append(hostEl);
      }
    }
    return hostEl;
  }
  function syncBodyDock() {
    if (typeof document === "undefined" || !document.body) return;
    const activeDock = Boolean(openTab) && docked && window.innerWidth >= 1200;
    document.body.classList.toggle("fl-wb-docked", activeDock);
  }
  function close() {
    openTab = "";
    docked = false;
    syncBodyDock();
    api.registry?.releaseAllCaches?.();
    if (hostEl) hostEl.innerHTML = "";
  }
  async function openLazyModule(modId, targetBody, renderOpts) {
    if (!api.registry?.isEnabled(modId)) {
      targetBody.innerHTML = `<div class="fl-wb-card"><p class="fl-muted">\u8BE5\u529F\u80FD\u6A21\u5757\u5DF2\u5728\u300C\u5185\u7F6E\u6A21\u5757\u603B\u5F00\u5173\u300D\u4E2D\u505C\u7528\u3002</p>${btn("wb-go:modules", "\u524D\u5F80\u6A21\u5757\u603B\u5F00\u5173", "fl-primary")}</div>`;
      return null;
    }
    targetBody.innerHTML = '<p class="fl-muted" style="padding:18px">\u6B63\u5728\u6309\u9700\u52A0\u8F7D\u6A21\u5757\u2026</p>';
    const mod = await api.registry.load(modId, {
      db: api.db,
      context: api.context,
      settings: api.settings,
      save: api.save,
      bus: api.bus,
      bridge: api.bridge
    });
    if (mod?.render) {
      if (renderOpts) await mod.render(targetBody, renderOpts);
      else await mod.render(targetBody, api);
    }
    return mod;
  }
  async function renderTab(tabId, initialText = "") {
    openTab = tabId || "snapshot";
    const el = ensureHost();
    const isExtra = ["modules", "excerpt", "wo-advanced", "multi-pane"].includes(openTab);
    const curDef = TABS.find((t) => t.id === openTab);
    const titles = {
      modules: "\u6A21\u5757\u603B\u5F00\u5173\u4E0E\u5171\u5B58\u7BA1\u7406",
      excerpt: "\u4E66\u6458 / \u6253\u7801\u4E0E\u5C0F\u8BF4\u5BFC\u51FA",
      "wo-advanced": "\u4E16\u754C\u4E66\u6DF1\u5EA6\u5DE5\u574A",
      "multi-pane": "\u591A\u7EBF\u5206\u5C4F\u5267\u573A"
    };
    const isDesktop = typeof window !== "undefined" && window.innerWidth >= 1200;
    syncBodyDock();
    el.innerHTML = `<div class="fl-wb-backdrop ${docked && isDesktop ? "fl-wb-docked-wrap" : ""}">
      <section class="fl-wb-drawer ${docked && isDesktop ? "fl-wb-drawer-dock" : ""}" role="dialog" aria-label="Folio \u5DE5\u4F5C\u53F0">
        <header class="fl-wb-head fl-between">
          <div class="fl-row" style="gap:8px;min-width:0">
            <b>${esc(titles[openTab] || "\u6E38\u73A9\u5DE5\u4F5C\u53F0")}</b>
          </div>
          <div class="fl-row" style="gap:4px">
            ${isDesktop ? btn("wb-toggle-dock", docked ? "\u53D6\u6D88\u505C\u9760" : "\u505C\u9760\u53F3\u4FA7", "fl-soft") : ""}
            ${ib("wb-close", "x", "\u5173\u95ED\u5DE5\u4F5C\u53F0")}
          </div>
        </header>
        ${isExtra ? "" : `<nav class="fl-wb-tabs fl-scroll">${TABS.map((t) => btn("wb-go:" + t.id, t.label, openTab === t.id ? "fl-on" : "")).join("")}</nav>`}
        <div class="fl-wb-body fl-scroll" id="fl-wb-body"></div>
        ${curDef?.nativeKey ? `<footer class="fl-wb-foot">${btn("native-fallback:" + curDef.nativeKey, "\u6253\u5F00\u9152\u9986\u539F\u751F\u9AD8\u7EA7\u9762\u677F", "fl-soft")}</footer>` : ""}
      </section>
    </div>`;
    const body = el.querySelector("#fl-wb-body");
    el.querySelector(".fl-wb-head").onclick = (e) => {
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (act === "wb-close") close();
      if (act === "wb-toggle-dock") {
        docked = !docked;
        renderTab(openTab);
      }
    };
    const tabsEl = el.querySelector(".fl-wb-tabs");
    if (tabsEl) {
      tabsEl.onclick = (e) => {
        const act = e.target.closest("[data-act]")?.dataset.act;
        if (act?.startsWith("wb-go:")) renderTab(act.slice(6));
      };
    }
    const footEl = el.querySelector(".fl-wb-foot");
    if (footEl) {
      footEl.onclick = (e) => {
        const act = e.target.closest("[data-act]")?.dataset.act;
        if (act?.startsWith("native-fallback:")) {
          close();
          api.nativeFallback?.(act.slice(16));
        }
      };
    }
    api.openLazyModule = openLazyModule;
    if (openTab === "snapshot") await openLazyModule("env-snapshot", body);
    else if (openTab === "worldbook") await wbWorldbook.render(body);
    else if (openTab === "preset") await wbPreset.render(body);
    else if (openTab === "api") await wbApi.render(body);
    else if (openTab === "persona") await wbPersona.render(body);
    else if (openTab === "plot") await openLazyModule("plot-director", body);
    else if (openTab === "entry-lib") await renderEntryLibrary(body, api);
    else if (openTab === "modules") renderModulesPanel(body, api);
    else if (openTab === "excerpt") await openLazyModule("excerpt-studio", body, { initialText, api });
    else if (openTab === "wo-advanced") await openLazyModule("wo-advanced", body);
    else if (openTab === "multi-pane") await openLazyModule("multi-pane", body);
  }
  return {
    open: (tabId, initialText = "") => renderTab(tabId, initialText),
    close,
    isOpen: () => Boolean(openTab),
    syncPersona: () => wbPersona.syncPrompt(),
    destroy: close
  };
}

// src/theme/package-io.js
function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function fromBase64Url(code) {
  const padded = String(code || "").trim().replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(String(code || "").trim().length / 4) * 4, "=");
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
function exportThemePackage({ settings: settings2, name, author, handle, license, notes, managedRegex = [] }) {
  const slots = {};
  for (const def of SLOT_DEFS) {
    if (settings2.slots?.[def.id]) slots[def.id] = structuredClone(settings2.slots[def.id]);
  }
  return {
    format: "folio-theme",
    version: 2,
    id: `theme_${Date.now().toString(36)}`,
    name: String(name || "\u6211\u7684\u4E3B\u9898").slice(0, 60),
    baseThemeId: settings2.themeId === "ink" ? "ink" : "paper",
    material: settings2.material || "liquid",
    accent: settings2.accent || "",
    authorCard: {
      author: String(author || "\u533F\u540D\u4F5C\u8005").slice(0, 40),
      handle: String(handle || "").slice(0, 60),
      license: String(license || "\u4E2A\u4EBA\u4F7F\u7528").slice(0, 40),
      notes: String(notes || "").slice(0, 200)
    },
    slots,
    managedRegex: Array.isArray(managedRegex) ? managedRegex.slice(0, 20) : [],
    exportedAt: Date.now()
  };
}
function parseThemePackage(raw) {
  const data = typeof raw === "string" ? JSON.parse(raw) : raw;
  if (!data || typeof data !== "object") throw new Error("\u65E0\u6548\u7684\u4E3B\u9898\u5305\u6570\u636E");
  if (data.format && data.format !== "folio-theme") {
    throw new Error("\u4E0D\u662F\u6709\u6548\u7684 .folio-theme \u4E3B\u9898\u5305");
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
    name: String(data.name || "\u5BFC\u5165\u4E3B\u9898").slice(0, 60),
    baseThemeId: data.baseThemeId === "ink" ? "ink" : "paper",
    material: ["liquid", "frosted", "paper", "custom"].includes(data.material) ? data.material : "liquid",
    accent: /^#[0-9a-f]{6}$/i.test(data.accent || "") ? data.accent : "",
    authorCard: {
      author: String(data.authorCard?.author || "\u672A\u77E5\u4F5C\u8005").slice(0, 40),
      handle: String(data.authorCard?.handle || "").slice(0, 60),
      license: String(data.authorCard?.license || "").slice(0, 40),
      notes: String(data.authorCard?.notes || "").slice(0, 200)
    },
    slots: safeSlots,
    managedRegex: Array.isArray(data.managedRegex) ? data.managedRegex.slice(0, 20) : [],
    updatedAt: Date.now()
  };
}
function encodeShareCode(settings2) {
  const compact = {
    v: 2,
    t: settings2.themeId === "ink" ? "i" : "p",
    m: settings2.material || "liquid",
    a: settings2.accent || "",
    s: settings2.slots || {}
  };
  return "FL2:" + toBase64Url(JSON.stringify(compact));
}
function decodeShareCode(code) {
  const trimmed = String(code || "").trim();
  if (!trimmed.startsWith("FL2:")) throw new Error("\u5206\u4EAB\u7801\u683C\u5F0F\u4E0D\u6B63\u786E\uFF08\u9700\u4EE5 FL2: \u5F00\u5934\uFF09");
  const data = JSON.parse(fromBase64Url(trimmed.slice(4)));
  return {
    themeId: data.t === "i" ? "ink" : "paper",
    material: ["liquid", "frosted", "paper", "custom"].includes(data.m) ? data.m : "liquid",
    accent: /^#[0-9a-f]{6}$/i.test(data.a || "") ? data.a : "",
    slots: data.s && typeof data.s === "object" ? data.s : {}
  };
}
function sliceVirtualThemeList(items, scrollTop, viewportHeight, rowHeight = 64, overscan = 6) {
  const total = items.length;
  const start = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
  const visibleCount = Math.ceil(viewportHeight / rowHeight) + overscan * 2;
  const end = Math.min(total, start + visibleCount);
  return {
    start,
    end,
    totalHeight: total * rowHeight,
    offsetTop: start * rowHeight,
    slice: items.slice(start, end)
  };
}

// src/views/floating-palette.js
var ACCENTS = ["#2f74b5", "#397361", "#875636", "#9d5973", "#72609a", "#455363"];
function createFloatingPalette(api) {
  let hostEl = null;
  let open = false;
  let collapsed = false;
  let activeCat = "material";
  let themeList = [];
  let themeScrollTop = 0;
  function ensureHost() {
    if (!hostEl) {
      hostEl = api.root.getElementById("fl-palette-host");
      if (!hostEl) {
        hostEl = document.createElement("div");
        hostEl.id = "fl-palette-host";
        api.root.querySelector(".fl-body")?.append(hostEl);
      }
    }
    return hostEl;
  }
  async function loadThemeIndex() {
    const rows = await api.db?.all("themeIndex").catch(() => []) || [];
    themeList = rows.filter((r) => r && !r.deleted).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  }
  function renderCategoryBody() {
    const s = api.settings;
    const mat = s.material || "liquid";
    const fx = s.slots?.effects?.value || { blur: 16, opacity: 0.82 };
    const typo = s.slots?.typography?.value || { size: 15, lineHeight: 1.72, letterSpacing: 0, paragraphGap: 12, fontFamily: "" };
    const wm = s.slots?.cardWatermark?.value || { opacity: 0 };
    if (activeCat === "material") {
      return `<div class="fl-segment">${MATERIALS.map((m) => btn("pal-mat:" + m.id, m.name, mat === m.id ? "fl-on" : "")).join("")}</div>
        <div class="fl-row" style="gap:6px;margin-top:8px">
          ${btn("pal-base:paper", "Paper Glass", s.themeId !== "ink" ? "fl-primary" : "fl-soft")}
          ${btn("pal-base:ink", "Night Ink", s.themeId === "ink" ? "fl-primary" : "fl-soft")}
        </div>
        <div class="fl-colors fl-between" style="margin-top:10px">
          ${ACCENTS.map((c) => btn("pal-color:" + c, c === s.accent ? icon("check", 16) : "", "", c).replace("<button ", `<button style="background:${c}" `)).join("")}
        </div>
        ${mat === "custom" ? `<label class="fl-line fl-row"><span>\u6A21\u7CCA\u5EA6 (${fx.blur}px)</span><input type="range" min="0" max="32" data-pal-range="blur" value="${fx.blur}"></label>
             <label class="fl-line fl-row"><span>\u4E0D\u900F\u660E\u5EA6 (${Math.round((fx.opacity || 0.82) * 100)}%)</span><input type="range" min="50" max="100" data-pal-range="opacity" value="${Math.round((fx.opacity || 0.82) * 100)}"></label>` : ""}`;
    }
    if (activeCat === "wallpaper") {
      return `<label class="fl-line fl-row"><span>\u6C34\u5370\u6D53\u5EA6 (${Math.round((wm.opacity || 0) * 100)}%)</span><input type="range" min="0" max="40" data-pal-range="watermark" value="${Math.round((wm.opacity || 0) * 100)}"></label>
        <div class="fl-row" style="gap:6px;margin-top:8px">${btn("shelf-gallery", "\u7BA1\u7406\u8F6E\u64AD/\u5C01\u9762\u56FE\u96C6", "fl-soft")}</div>`;
    }
    if (activeCat === "typography") {
      return `<div class="fl-col" style="gap:6px">
        <input type="text" id="pal-font" class="fl-field" spellcheck="false" value="${esc(typo.fontFamily || "")}" placeholder="\u5B57\u4F53\u540D\uFF08\u5982 PingFang SC, serif\uFF09">
        <label class="fl-line fl-row"><span>\u5B57\u53F7 (${typo.size}px)</span><input type="range" min="12" max="22" data-pal-range="size" value="${typo.size}"></label>
        <label class="fl-line fl-row"><span>\u884C\u8DDD (${typo.lineHeight})</span><input type="range" min="13" max="22" data-pal-range="lh" value="${Math.round((typo.lineHeight || 1.72) * 10)}"></label>
        <label class="fl-line fl-row"><span>\u72B6\u6001\u680F\u72EC\u7ACB\u5B57\u4F53</span><input type="checkbox" id="pal-status-font" ${typo.statusFontEnabled ? "checked" : ""}></label>
      </div>`;
    }
    if (activeCat === "themes") {
      const win = sliceVirtualThemeList(themeList, themeScrollTop, 180, 56, 3);
      return `<div class="fl-col" style="gap:8px">
        <div class="fl-row" style="gap:6px;flex-wrap:wrap">
          ${btn("pal-export", "\u5BFC\u51FA .folio-theme", "fl-primary")}
          <input type="file" id="pal-import-file" accept=".json,.folio-theme" style="display:none">
          ${btn("pal-import-btn", "\u5BFC\u5165\u4E3B\u9898\u5305", "fl-soft")}
          ${btn("pal-share-code", "\u590D\u5236\u5206\u4EAB\u7801", "fl-soft")}
          ${btn("pal-apply-code", "\u7C98\u8D34\u5206\u4EAB\u7801", "fl-soft")}
        </div>
        <div class="fl-vlist" id="pal-theme-vlist" style="height:180px;overflow:auto;position:relative">
          <div style="height:${win.totalHeight}px;position:relative">
            <div style="position:absolute;inset:0 0 auto 0;transform:translateY(${win.offsetTop}px)">
              ${win.slice.length ? win.slice.map((t) => `<div class="fl-wb-card" style="height:50px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center"><span class="fl-cut"><b>${esc(t.name)}</b> <small>${esc(t.authorCard?.author || "")}</small></span>${btn("pal-load-theme:" + t.id, "\u5E94\u7528", "fl-soft")}</div>`).join("") : '<p class="fl-muted">\u6682\u65E0\u5DF2\u4FDD\u5B58\u4E3B\u9898\u5305\uFF08\u652F\u6301 2,000+ \u865A\u62DF\u5217\u8868\u6D41\u7545\u6D4F\u89C8\uFF09\u3002</p>'}
            </div>
          </div>
        </div>
      </div>`;
    }
    return `<div class="fl-col" style="gap:6px">
      <div class="fl-row" style="gap:6px;flex-wrap:wrap">
        ${btn("pal-width:centered", "\u684C\u9762\u540C\u5BBD\u5C45\u4E2D", "fl-soft")}
        ${btn("pal-width:full", "\u94FA\u6EE1\u5BBD\u5C4F", "fl-soft")}
        ${btn("pal-divider:subtle", "\u6781\u7EC6\u5206\u9694", "fl-soft")}
        ${btn("pal-divider:line", "\u6E05\u6670\u7EBF\u6761", "fl-soft")}
      </div>
      <div class="fl-row" style="gap:6px">
        ${btn("pal-reset", "\u91CD\u7F6E\u672C\u9879\u8986\u76D6", "fl-soft")}
        ${btn("hide", s.hide ? "\u663E\u793A\u53F3\u4E0B\u89D2\u8C03\u8272\u7403" : "\u9690\u85CF\u53F3\u4E0B\u89D2\u8C03\u8272\u7403", "fl-soft")}
      </div>
    </div>`;
  }
  function render() {
    const el = ensureHost();
    if (!open) {
      el.innerHTML = "";
      return;
    }
    const cats = [...PALETTE_CATEGORIES, { id: "themes", label: "\u4E3B\u9898\u5305" }];
    el.innerHTML = `<aside class="fl-fpal ${collapsed ? "fl-fpal-min" : ""}" aria-label="\u60AC\u6D6E\u5B9E\u65F6\u8C03\u8272\u76D8">
      <header class="fl-between fl-fpal-head">
        <b>\u5B9E\u65F6\u8C03\u8272\u76D8</b>
        <div class="fl-row" style="gap:4px">
          ${btn("pal-collapse", collapsed ? "\u5C55\u5F00" : "\u6298\u53E0", "fl-soft")}
          ${ib("pal-close", "x", "\u5173\u95ED\u8C03\u8272\u76D8")}
        </div>
      </header>
      ${collapsed ? "" : `<div class="fl-fpal-body">${renderCategoryBody()}</div>
        <nav class="fl-fpal-cats fl-scroll">${cats.map((c) => btn("pal-cat:" + c.id, c.label, activeCat === c.id ? "fl-on" : "")).join("")}</nav>`}
    </aside>`;
    const box = el.querySelector(".fl-fpal");
    box.querySelector("#pal-theme-vlist")?.addEventListener("scroll", (e) => {
      themeScrollTop = e.target.scrollTop;
      render();
    });
    box.oninput = (e) => {
      const k = e.target.dataset?.palRange;
      if (k === "blur") setSlotOverride(api.settings, "effects", { blur: Number(e.target.value) });
      else if (k === "opacity") setSlotOverride(api.settings, "effects", { opacity: Number(e.target.value) / 100 });
      else if (k === "watermark") setSlotOverride(api.settings, "cardWatermark", { opacity: Number(e.target.value) / 100 });
      else if (k === "size") setSlotOverride(api.settings, "typography", { size: Number(e.target.value) });
      else if (k === "lh") setSlotOverride(api.settings, "typography", { lineHeight: Number(e.target.value) / 10 });
      else return;
      api.save();
      api.applyTheme?.();
    };
    box.onchange = async (e) => {
      if (e.target.id === "pal-font") {
        setSlotOverride(api.settings, "typography", { fontFamily: e.target.value });
        api.save();
        api.applyTheme?.();
      } else if (e.target.id === "pal-status-font") {
        setSlotOverride(api.settings, "typography", { statusFontEnabled: e.target.checked });
        api.save();
        api.applyTheme?.();
      } else if (e.target.id === "pal-import-file") {
        const f = e.target.files?.[0];
        if (!f) return;
        try {
          const pkg = parseThemePackage(await f.text());
          await api.db?.put("themeIndex", pkg);
          themeList.unshift(pkg);
          api.settings.themeId = pkg.baseThemeId;
          api.settings.material = pkg.material;
          if (pkg.accent) api.settings.accent = pkg.accent;
          api.settings.slots = pkg.slots;
          api.save();
          api.applyTheme?.();
          api.notify(`\u5DF2\u5BFC\u5165\u4E3B\u9898\u300C${pkg.name}\u300D \xB7 \u4F5C\u8005\uFF1A${pkg.authorCard.author}`);
          render();
        } catch (err) {
          api.notify(err?.message || "\u5BFC\u5165\u4E3B\u9898\u5305\u5931\u8D25");
        }
      }
    };
    box.onclick = async (e) => {
      const target = e.target.closest("[data-act]");
      if (!target) return;
      const [act, val] = target.dataset.act.split(":");
      if (act === "pal-close") {
        open = false;
        render();
      } else if (act === "pal-collapse") {
        collapsed = !collapsed;
        render();
      } else if (act === "pal-cat") {
        activeCat = val;
        if (val === "themes") await loadThemeIndex();
        render();
      } else if (act === "pal-mat") {
        api.settings.material = val;
        api.save();
        api.applyTheme?.();
        render();
      } else if (act === "pal-base") {
        api.settings.themeId = val;
        delete api.settings.accent;
        api.save();
        api.applyTheme?.();
        api.draw();
        render();
      } else if (act === "pal-color") {
        api.settings.accent = val;
        api.save();
        api.applyTheme?.();
        render();
      } else if (act === "pal-width") {
        setSlotOverride(api.settings, "readingTheme", { widthMode: val });
        api.save();
        api.applyTheme?.();
      } else if (act === "pal-divider") {
        setSlotOverride(api.settings, "floorDivider", { style: val });
        api.save();
        api.applyTheme?.();
      } else if (act === "pal-reset") {
        resetSlotToTheme(api.settings);
        api.save();
        api.applyTheme?.();
        api.notify("\u5DF2\u6062\u590D\u5B98\u65B9\u57FA\u51C6\u69FD\u4F4D");
        render();
      } else if (act === "pal-export") {
        const pkg = exportThemePackage({
          settings: api.settings,
          name: "\u6211\u7684 Folio \u4E3B\u9898",
          author: api.context?.()?.name1 || "\u4F5C\u8005"
        });
        const blob = new Blob([JSON.stringify(pkg, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${pkg.name}.folio-theme`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1e3);
        api.notify("\u5DF2\u5BFC\u51FA .folio-theme \u4E3B\u9898\u5305");
      } else if (act === "pal-import-btn") {
        box.querySelector("#pal-import-file")?.click();
      } else if (act === "pal-share-code") {
        const code = encodeShareCode(api.settings);
        await navigator.clipboard?.writeText?.(code).catch(() => {
        });
        api.notify("\u5DF2\u590D\u5236\u914D\u7F6E\u5206\u4EAB\u7801");
      } else if (act === "pal-apply-code") {
        const raw = prompt("\u7C98\u8D34 FL2: \u5F00\u5934\u7684\u914D\u7F6E\u5206\u4EAB\u7801");
        if (!raw) return;
        try {
          const decoded = decodeShareCode(raw);
          Object.assign(api.settings, decoded);
          api.save();
          api.applyTheme?.();
          api.notify("\u5DF2\u5E94\u7528\u5206\u4EAB\u7801\u4E3B\u9898\u914D\u7F6E");
          render();
        } catch (err) {
          api.notify(err?.message || "\u5206\u4EAB\u7801\u65E0\u6548");
        }
      } else if (act === "pal-load-theme") {
        const pkg = themeList.find((x) => x.id === val);
        if (pkg) {
          api.settings.themeId = pkg.baseThemeId;
          api.settings.material = pkg.material;
          if (pkg.accent) api.settings.accent = pkg.accent;
          api.settings.slots = pkg.slots || {};
          api.save();
          api.applyTheme?.();
          api.notify(`\u5DF2\u5E94\u7528\uFF1A${pkg.name}`);
        }
      } else if (act === "hide") {
        api.settings.hide = !api.settings.hide;
        api.save();
        api.draw();
        render();
      } else if (act === "shelf-gallery") {
        open = false;
        render();
        api.dispatch?.("shelf-gallery");
      }
    };
  }
  return {
    open(cat = "material") {
      activeCat = cat || "material";
      open = true;
      collapsed = false;
      if (activeCat === "themes") loadThemeIndex().then(render);
      else render();
    },
    close() {
      open = false;
      render();
    },
    toggle() {
      open = !open;
      render();
    },
    isOpen: () => open
  };
}

// src/views/reader/qr-bar.js
function createQrBar(api) {
  let items = [];
  let loaded = false;
  async function load() {
    const rows = await api.db?.all("qrSets").catch(() => []) || [];
    items = rows.filter((r) => r && !r.deleted);
    if (!items.length) {
      items = [
        { id: "qr_1", label: "\u7EE7\u7EED\u63A8\u8FDB", text: "\uFF08\u8BF7\u81EA\u7136\u63A8\u8FDB\u5F53\u524D\u5267\u60C5\uFF0C\u6CE8\u91CD\u7EC6\u8282\u63CF\u5199\u4E0E\u4EBA\u7269\u5FC3\u7406\u3002\uFF09" },
        { id: "qr_2", label: "\u653E\u6162\u8282\u594F", text: "\uFF08\u8BF7\u653E\u6162\u8282\u594F\uFF0C\u591A\u5199\u73AF\u5883\u6C1B\u56F4\u4E0E\u5FAE\u52A8\u4F5C\u3002\uFF09" },
        { id: "qr_3", label: "\u5C55\u5F00\u5BF9\u8BDD", text: "\uFF08\u589E\u52A0\u89D2\u8272\u95F4\u7684\u81EA\u7136\u5BF9\u8BDD\u4E0E\u8BD5\u63A2\u3002\uFF09" }
      ];
    }
    loaded = true;
    return items;
  }
  function injectToInput(text, sendNow = false) {
    const ta = document.getElementById("send_textarea");
    if (!ta) return api.notify("\u672A\u627E\u5230\u8F93\u5165\u6846");
    ta.value = ta.value ? `${ta.value}
${text}` : text;
    ta.dispatchEvent(new Event("input", { bubbles: true }));
    if (sendNow) document.getElementById("send_but")?.click();
  }
  async function showManager() {
    if (!loaded) await load();
    api.sheet(
      "QR \u5FEB\u6377\u56DE\u590D",
      `<div class="fl-col" style="gap:8px">
        <div class="fl-row" style="gap:6px">
          <input type="text" id="fl-qr-label" class="fl-field" style="width:110px" spellcheck="false" placeholder="\u6309\u94AE\u540D">
          <input type="text" id="fl-qr-text" class="fl-field fl-grow" spellcheck="false" placeholder="\u5FEB\u6377\u56DE\u590D\u5185\u5BB9">
          ${btn("qr-add", "\u6DFB\u52A0", "fl-primary")}
        </div>
        <div class="fl-wb-list">${items.map(
        (it) => `<div class="fl-wb-card"><div class="fl-between">
              <span class="fl-cut"><b>${esc(it.label)}</b> <small class="fl-muted">${esc(it.text)}</small></span>
              <span class="fl-row" style="gap:4px">
                ${btn("qr-use:" + it.id, "\u586B\u5165", "fl-soft")}
                ${btn("qr-del:" + it.id, "\u5220\u9664", "fl-soft")}
              </span>
            </div></div>`
      ).join("")}</div>
      </div>`
    );
    const modal = api.root.getElementById("fl-modal");
    const sheetEl = modal?.querySelector(".fl-sheet");
    if (!sheetEl) return;
    sheetEl.addEventListener("click", async (e) => {
      const el = e.target.closest("[data-act]");
      if (!el) return;
      const [act, id] = el.dataset.act.split(":");
      if (act === "qr-add") {
        e.stopPropagation();
        const label = modal.querySelector("#fl-qr-label")?.value?.trim();
        const text = modal.querySelector("#fl-qr-text")?.value?.trim();
        if (!label || !text) return;
        const rec = { id: `qr_${Date.now().toString(36)}`, label, text, updatedAt: Date.now() };
        await api.db?.put("qrSets", rec);
        items.push(rec);
        await showManager();
      } else if (act === "qr-use") {
        e.stopPropagation();
        const it = items.find((x) => x.id === id);
        if (it) injectToInput(it.text, false);
        api.close();
      } else if (act === "qr-del") {
        e.stopPropagation();
        items = items.filter((x) => x.id !== id);
        await api.db?.delete("qrSets", id);
        await showManager();
      }
    });
  }
  return { load, getItems: () => items, injectToInput, showManager };
}

// src/views/reader/input-capsule.js
function createInputCapsule(api, qrBar) {
  let barEl = null;
  let qrExpanded = false;
  let guideNode = null;
  function ensureMounted() {
    const formSheld = document.getElementById("form_sheld");
    const sendForm = document.getElementById("send_form");
    if (!formSheld || !sendForm) return null;
    if (!barEl || !barEl.isConnected) {
      barEl = document.createElement("div");
      barEl.id = "fl-reader-aux";
      barEl.className = "fl-reader-aux";
      formSheld.insertBefore(barEl, sendForm);
      barEl.addEventListener("click", (e) => {
        const el = e.target.closest("[data-aux]");
        if (!el) return;
        e.stopPropagation();
        const [act, val] = el.dataset.aux.split(":");
        if (act === "qr-toggle") {
          qrExpanded = !qrExpanded;
          render();
        } else if (act === "qr-send") {
          const item = qrBar.getItems().find((x) => x.id === val);
          if (item) qrBar.injectToInput(item.text, false);
        } else if (act === "reroll") {
          const regen = document.getElementById("option_regenerate");
          if (regen) regen.click();
          else api.context?.()?.Generate?.("regenerate");
        } else if (act === "send") {
          document.getElementById("send_but")?.click();
        } else if (act === "plot") {
          api.openWorkbench?.("plot");
        } else if (act === "persona") {
          api.openWorkbench?.("persona");
        } else if (act === "dock") {
          api.openDock?.();
        } else if (act === "pure") {
          api.togglePureReading?.();
        }
      });
    }
    return barEl;
  }
  function render() {
    if (!api.state.reading) return unmount();
    const el = ensureMounted();
    if (!el) return;
    const qrItems = qrBar.getItems();
    const guideHtml = guideNode ? `<button type="button" class="fl-aux-guide" data-aux="plot">\u5F15\u5BFC\u4E2D \xB7 ${esc(guideNode.title)}</button>` : "";
    const qrStrip = qrExpanded ? `<div class="fl-aux-qr">${qrItems.map((it) => `<button type="button" class="fl-aux-chip" data-aux="qr-send:${esc(it.id)}">${esc(it.label)}</button>`).join("")}</div>` : "";
    el.innerHTML = `${guideHtml}${qrStrip}
      <div class="fl-aux-tools">
        <button type="button" class="fl-aux-chip" data-aux="qr-toggle">\u5FEB\u6377\u56DE\u590D${qrExpanded ? " \u25BE" : ""}</button>
        <button type="button" class="fl-aux-chip" data-aux="reroll" title="\u91CD\u65B0\u751F\u6210">\u91CD Roll</button>
        <button type="button" class="fl-aux-chip" data-aux="persona">\u4EBA\u8BBE</button>
        <button type="button" class="fl-aux-chip" data-aux="plot">\u5267\u60C5</button>
        <button type="button" class="fl-aux-chip" data-aux="dock">\u6536\u7EB3</button>
        <button type="button" class="fl-aux-chip" data-aux="pure">\u7EAF\u51C0</button>
      </div>`;
  }
  function setGuideNode(node) {
    guideNode = node || null;
    if (api.state.reading) render();
  }
  function unmount() {
    barEl?.remove();
    barEl = null;
  }
  return { render, setGuideNode, unmount };
}

// src/views/reader/sel-menu.js
function installSelectionMenu({ signal, isReading, onAction }) {
  let menuEl = null;
  let current = null;
  let timer = 0;
  function hide() {
    current = null;
    if (menuEl) menuEl.hidden = true;
  }
  function ensureMenu() {
    if (menuEl && menuEl.isConnected) return menuEl;
    menuEl = document.createElement("div");
    menuEl.id = "fl-sel-menu";
    menuEl.className = "fl-sel-menu";
    menuEl.hidden = true;
    menuEl.innerHTML = [
      ["edit", "\u76F4\u63A5\u6539\u5B57"],
      ["copy", "\u590D\u5236"],
      ["excerpt", "\u4E66\u6458"],
      ["redact", "\u6253\u7801"],
      ["note", "\u6279\u6CE8"]
    ].map(([act, label]) => `<button type="button" data-sel-act="${act}">${label}</button>`).join("");
    menuEl.addEventListener("pointerdown", (e) => e.preventDefault());
    menuEl.addEventListener("click", (e) => {
      const btn2 = e.target.closest("[data-sel-act]");
      if (!btn2 || !current) return;
      e.stopPropagation();
      const payload = { ...current };
      const act = btn2.dataset.selAct;
      hide();
      window.getSelection?.()?.removeAllRanges?.();
      onAction?.(act, payload);
    });
    document.body.append(menuEl);
    return menuEl;
  }
  function extractContext(sel) {
    if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
    const range = sel.getRangeAt(0);
    const node = range.commonAncestorContainer;
    const el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return null;
    const mesText = el.closest?.(".mes_text");
    const mes = el.closest?.("#chat .mes");
    if (!mesText || !mes) return null;
    const selectedText = sel.toString().trim();
    if (!selectedText || selectedText.length > 2e3) return null;
    const floorIndex = Number(mes.getAttribute("mesid"));
    if (!Number.isInteger(floorIndex) || floorIndex < 0) return null;
    const full = mesText.textContent || "";
    const pos = full.indexOf(selectedText);
    const beforeCtx = pos > 0 ? full.slice(Math.max(0, pos - 24), pos) : "";
    const afterCtx = pos >= 0 ? full.slice(pos + selectedText.length, pos + selectedText.length + 24) : "";
    return { floorIndex, selectedText, beforeCtx, afterCtx, rect: range.getBoundingClientRect() };
  }
  function inspect() {
    if (!isReading()) return hide();
    const sel = window.getSelection?.();
    const info = extractContext(sel);
    if (!info || !info.rect.width && !info.rect.height) return hide();
    current = info;
    const m = ensureMenu();
    m.hidden = false;
    const mw = m.offsetWidth || 280;
    const left = Math.max(8, Math.min(window.innerWidth - mw - 8, info.rect.left + info.rect.width / 2 - mw / 2));
    const top = Math.max(10, info.rect.top - 48);
    m.style.left = `${left}px`;
    m.style.top = `${top}px`;
  }
  function scheduleInspect() {
    clearTimeout(timer);
    timer = setTimeout(inspect, 90);
  }
  document.addEventListener("pointerup", scheduleInspect, { signal });
  document.addEventListener("selectionchange", scheduleInspect, { signal });
  document.addEventListener(
    "scroll",
    () => {
      if (menuEl && !menuEl.hidden) hide();
    },
    { capture: true, passive: true, signal }
  );
  const destroy = () => {
    clearTimeout(timer);
    menuEl?.remove();
    menuEl = null;
  };
  signal?.addEventListener("abort", destroy, { once: true });
  return { hide, destroy };
}

// src/core/text-anchor.js
var PROTECTED_BLOCK_RE = /<(think|thinking|cot|reasoning|analysis|style|script|iframe|details|status[-_]?bar|status|pre|code|svg|template|updatevariable|variableupdate)\b[^<>]*>[\s\S]*?(?:<\/\1\s*>|$)|<!--[\s\S]*?(?:-->|$)|<[a-z][^<>]*\bstyle\s*=\s*["'][^"']*["'][^<>]*>[\s\S]*?<\/[a-z]+>|<(?:div|section|aside)\b[^<>]*(?:class|id)\s*=\s*["'][^"']*status[-_]?bar[^"']*["'][^<>]*>[\s\S]*?<\/(?:div|section|aside)>|<\/?[a-z][^<>]*>/gi;
function getProtectedSpans(rawMes) {
  const spans = [];
  if (typeof rawMes !== "string") return spans;
  PROTECTED_BLOCK_RE.lastIndex = 0;
  let m;
  while ((m = PROTECTED_BLOCK_RE.exec(rawMes)) !== null) {
    spans.push([m.index, m.index + m[0].length]);
    if (m[0].length === 0) PROTECTED_BLOCK_RE.lastIndex++;
  }
  return spans;
}
function overlapsProtected(start, end, spans) {
  for (const [s, e] of spans) {
    if (start < e && end > s) return true;
    if (s >= end) break;
  }
  return false;
}
function normalize(str) {
  return String(str ?? "").replace(/\s+/g, "").toLowerCase();
}
function suffixMatchScore(rawBefore, ctxBefore) {
  const a = normalize(rawBefore);
  const b = normalize(ctxBefore);
  if (!b) return 0;
  let matched = 0;
  const max = Math.min(a.length, b.length, 25);
  for (let i = 1; i <= max; i++) {
    if (a[a.length - i] === b[b.length - i]) matched++;
    else break;
  }
  return matched / Math.min(b.length, 25);
}
function prefixMatchScore(rawAfter, ctxAfter) {
  const a = normalize(rawAfter);
  const b = normalize(ctxAfter);
  if (!b) return 0;
  let matched = 0;
  const max = Math.min(a.length, b.length, 25);
  for (let i = 0; i < max; i++) {
    if (a[i] === b[i]) matched++;
    else break;
  }
  return matched / Math.min(b.length, 25);
}
function locateSelectionInRaw(rawMes, selectedText, beforeCtx = "", afterCtx = "") {
  if (typeof rawMes !== "string" || typeof selectedText !== "string") {
    return { ok: false, fallback: true, reason: "invalid_input", approximateIndex: 0 };
  }
  const needle = selectedText;
  if (!needle.length) {
    return { ok: false, fallback: true, reason: "empty_selection", approximateIndex: 0 };
  }
  const spans = getProtectedSpans(rawMes);
  const candidates = [];
  let from = 0;
  while (from <= rawMes.length - needle.length) {
    const idx = rawMes.indexOf(needle, from);
    if (idx === -1) break;
    const end = idx + needle.length;
    if (!overlapsProtected(idx, end, spans)) {
      candidates.push({ start: idx, end });
    }
    from = idx + 1;
  }
  if (candidates.length === 1) {
    return {
      ok: true,
      fallback: false,
      strategy: "unique",
      start: candidates[0].start,
      end: candidates[0].end,
      matchedText: needle
    };
  }
  if (candidates.length > 1) {
    const before = String(beforeCtx || "").slice(-25);
    const after = String(afterCtx || "").slice(0, 25);
    if (!before && !after) {
      return {
        ok: false,
        fallback: true,
        reason: "ambiguous_no_context",
        approximateIndex: candidates[0].start,
        candidateCount: candidates.length
      };
    }
    const scored = candidates.map((c) => {
      const bScore = suffixMatchScore(rawMes.slice(Math.max(0, c.start - 40), c.start), before);
      const aScore = prefixMatchScore(rawMes.slice(c.end, c.end + 40), after);
      const weight = (before ? bScore : 0) + (after ? aScore : 0);
      return { ...c, bScore, aScore, score: weight };
    }).sort((x, y) => y.score - x.score);
    const best = scored[0];
    const second = scored[1];
    const margin = best.score - (second?.score ?? 0);
    if (best.score >= 0.45 && margin >= 0.15) {
      return {
        ok: true,
        fallback: false,
        strategy: "context-anchor",
        start: best.start,
        end: best.end,
        score: best.score,
        matchedText: needle
      };
    }
    return {
      ok: false,
      fallback: true,
      reason: "ambiguous_context",
      approximateIndex: best.start,
      candidateCount: candidates.length
    };
  }
  const probe = needle.trim().slice(0, 8);
  const approx = probe.length >= 2 ? Math.max(0, rawMes.indexOf(probe)) : 0;
  return {
    ok: false,
    fallback: true,
    reason: "not_found_or_protected",
    approximateIndex: approx
  };
}
function applyAnchoredReplace(rawMes, match, replacement) {
  if (!match?.ok || typeof rawMes !== "string") {
    return { ok: false, nextMes: rawMes, reason: "no_match" };
  }
  const { start, end, matchedText } = match;
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end > rawMes.length || end < start) {
    return { ok: false, nextMes: rawMes, reason: "invalid_range" };
  }
  if (matchedText != null && rawMes.slice(start, end) !== matchedText) {
    return { ok: false, nextMes: rawMes, reason: "stale_match" };
  }
  const spans = getProtectedSpans(rawMes);
  if (overlapsProtected(start, end, spans)) {
    return { ok: false, nextMes: rawMes, reason: "protected_span" };
  }
  return {
    ok: true,
    nextMes: rawMes.slice(0, start) + String(replacement ?? "") + rawMes.slice(end)
  };
}

// src/views/reader/inline-edit.js
function persistFloorEdit(api, floorIndex, nextMes) {
  const ctx = api.context?.();
  if (!ctx?.chat?.[floorIndex]) throw new Error("\u8BE5\u697C\u5C42\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9");
  ctx.chat[floorIndex].mes = nextMes;
  ctx.saveChat?.();
  if (ctx.eventSource?.emit && ctx.eventTypes?.MESSAGE_EDITED) {
    ctx.eventSource.emit(ctx.eventTypes.MESSAGE_EDITED, floorIndex);
  }
  const mesText = document.querySelector(`#chat .mes[mesid="${floorIndex}"] .mes_text`);
  if (mesText && typeof ctx.messageFormatting === "function") {
    mesText.innerHTML = ctx.messageFormatting(
      nextMes,
      ctx.chat[floorIndex].name,
      ctx.chat[floorIndex].is_system,
      ctx.chat[floorIndex].is_user,
      floorIndex
    );
  }
  api.bridge?.refreshCounts?.();
}
function openInlineEdit(api, payload) {
  const ctx = api.context?.();
  const row = ctx?.chat?.[payload.floorIndex];
  if (!row || typeof row.mes !== "string") {
    return api.notify("\u672A\u627E\u5230\u5BF9\u5E94\u697C\u5C42\u539F\u6587");
  }
  const match = locateSelectionInRaw(
    row.mes,
    payload.selectedText,
    payload.beforeCtx,
    payload.afterCtx
  );
  if (match.ok) {
    const beforePreview = row.mes.slice(Math.max(0, match.start - 36), match.start);
    const afterPreview = row.mes.slice(match.end, match.end + 36);
    api.sheet(
      `\u76F4\u63A5\u6539\u5B57 \xB7 #${payload.floorIndex}`,
      `<div class="fl-col" style="gap:10px">
        <div class="fl-inline-ctx">
          <span class="fl-ctx-fade">${esc(beforePreview)}</span>
          <textarea id="fl-inline-val" class="fl-field fl-area" spellcheck="false" rows="3">${esc(payload.selectedText)}</textarea>
          <span class="fl-ctx-fade">${esc(afterPreview)}</span>
        </div>
        <small class="fl-muted">\u5DF2\u901A\u8FC7\u539F\u6587\u951A\u70B9\u7CBE\u786E\u5B9A\u4F4D\uFF0C\u4FDD\u5B58\u65F6\u4E0D\u4F1A\u6539\u52A8\u72B6\u6001\u680F\u6216\u9690\u85CF\u6807\u7B7E\u3002</small>
        <div class="fl-row" style="justify-content:flex-end;gap:8px">
          ${btn("inline-cancel", "\u53D6\u6D88", "fl-soft")}
          ${btn("inline-save", "\u4FDD\u5B58\u4FEE\u6539", "fl-primary")}
        </div>
      </div>`
    );
    const sheetEl2 = api.root.querySelector("#fl-modal .fl-sheet");
    sheetEl2?.addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (act === "inline-cancel") return api.close();
      if (act === "inline-save") {
        e.stopPropagation();
        const val = sheetEl2.querySelector("#fl-inline-val")?.value ?? "";
        const applied = applyAnchoredReplace(row.mes, match, val);
        if (!applied.ok) return api.notify("\u539F\u6587\u5DF2\u53D8\u5316\u6216\u547D\u4E2D\u4FDD\u62A4\u533A\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5");
        persistFloorEdit(api, payload.floorIndex, applied.nextMes);
        api.close();
        api.notify("\u5DF2\u7CBE\u51C6\u4FDD\u5B58\u5C40\u90E8\u4FEE\u6539");
      }
    });
    return;
  }
  api.sheet(
    `\u6574\u697C\u5B89\u5168\u7F16\u8F91 \xB7 #${payload.floorIndex}`,
    `<div class="fl-col" style="gap:10px">
      <div class="fl-wb-card"><small>\u9009\u4E2D\u6587\u672C\u7ECF\u6B63\u5219\u6539\u5199\u6216\u5B58\u5728\u591A\u5904\u91CD\u590D\uFF0C\u4E3A\u9632\u8BEF\u6539\u72B6\u6001\u680F\u4E0E\u9690\u85CF\u6807\u7B7E\uFF0C\u5DF2\u5207\u6362\u4E3A\u6574\u697C\u5B89\u5168\u7F16\u8F91\u3002</small></div>
      <textarea id="fl-full-raw" class="fl-field fl-area" spellcheck="false" rows="10">${esc(row.mes)}</textarea>
      <div class="fl-row" style="justify-content:flex-end;gap:8px">
        ${btn("inline-cancel", "\u53D6\u6D88", "fl-soft")}
        ${btn("inline-save-full", "\u4FDD\u5B58\u6574\u697C", "fl-primary")}
      </div>
    </div>`
  );
  const sheetEl = api.root.querySelector("#fl-modal .fl-sheet");
  const ta = sheetEl?.querySelector("#fl-full-raw");
  if (ta && match.approximateIndex > 0) {
    try {
      ta.setSelectionRange(match.approximateIndex, match.approximateIndex + Math.min(payload.selectedText.length, 40));
    } catch {
    }
  }
  sheetEl?.addEventListener("click", (e) => {
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (act === "inline-cancel") return api.close();
    if (act === "inline-save-full") {
      e.stopPropagation();
      const next = ta?.value ?? row.mes;
      persistFloorEdit(api, payload.floorIndex, next);
      api.close();
      api.notify("\u5DF2\u4FDD\u5B58\u6574\u697C\u539F\u6587");
    }
  });
}
function openQuickNote(api, payload) {
  const ctx = api.context?.();
  const card = ctx?.characters?.[ctx?.characterId];
  api.sheet(
    "\u6DFB\u52A0\u6279\u6CE8\u4E0E\u4E66\u6458",
    `<div class="fl-col" style="gap:10px">
      <div class="fl-wb-card"><p>${esc(payload.selectedText.slice(0, 260))}</p></div>
      <textarea id="fl-note-text" class="fl-field fl-area" spellcheck="false" rows="3" placeholder="\u5199\u4E0B\u6279\u6CE8\u6216\u611F\u53D7\uFF08\u53EF\u9009\uFF09"></textarea>
      <div class="fl-row" style="justify-content:flex-end;gap:8px">
        ${btn("note-cancel", "\u53D6\u6D88", "fl-soft")}
        ${btn("note-save", "\u4FDD\u5B58\u5230\u7B14\u8BB0", "fl-primary")}
      </div>
    </div>`
  );
  const sheetEl = api.root.querySelector("#fl-modal .fl-sheet");
  sheetEl?.addEventListener("click", async (e) => {
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (act === "note-cancel") return api.close();
    if (act === "note-save") {
      e.stopPropagation();
      const text = sheetEl.querySelector("#fl-note-text")?.value?.trim() || "";
      await api.db?.put("notes", {
        id: `note_${Date.now().toString(36)}`,
        charId: card?.avatar || "global",
        floorIndex: payload.floorIndex,
        quote: payload.selectedText,
        text,
        updatedAt: Date.now()
      });
      api.close();
      api.notify("\u5DF2\u4FDD\u5B58\u81F3\u89D2\u8272\u7B14\u8BB0");
    }
  });
}

// src/core/smart-importer.js
function auditBeautyConflicts(rawText = "") {
  const issues = [];
  const text = String(rawText ?? "");
  if (!text) return issues;
  if (/(?:^|[\s{;])(?:\*|html|body|button|input|select|textarea)\s*\{[^}]*!important/i.test(text)) {
    issues.push({
      level: "warn",
      code: "global_important",
      message: "\u68C0\u6D4B\u5230\u5168\u5C40\u88F8\u6807\u7B7E !important \u6837\u5F0F\uFF0C\u53EF\u80FD\u8986\u76D6\u9605\u8BFB\u5668\u754C\u9762\u3002"
    });
  }
  if (/#chat\s*>\s*\.mes\b/i.test(text)) {
    issues.push({
      level: "warn",
      code: "strict_child_mes",
      message: "\u68C0\u6D4B\u5230 #chat > .mes \u4E25\u683C\u5B50\u9009\u62E9\u5668\uFF0C\u5728\u865A\u62DF\u6EDA\u52A8\u73AF\u5883\u4E0B\u53EF\u80FD\u5931\u6548\u3002"
    });
  }
  const openStyle = (text.match(/<style\b/gi) || []).length;
  const closeStyle = (text.match(/<\/style>/gi) || []).length;
  if (openStyle !== closeStyle) {
    issues.push({
      level: "error",
      code: "unclosed_style",
      message: "\u68C0\u6D4B\u5230\u672A\u95ED\u5408\u7684 <style> \u6807\u7B7E\uFF0C\u53EF\u80FD\u5F71\u54CD\u540E\u7EED\u697C\u5C42\u6392\u7248\u3002"
    });
  }
  const b64Matches = text.match(/data:image\/[a-z+]+;base64,[a-z0-9+/=]{50000,}/gi) || [];
  if (b64Matches.length) {
    issues.push({
      level: "warn",
      code: "large_base64",
      message: `\u68C0\u6D4B\u5230 ${b64Matches.length} \u5904\u5927\u4F53\u79EF\u5185\u8054\u56FE\u7247\uFF0C\u5EFA\u8BAE\u6539\u4E3A\u5916\u94FE\u6216\u672C\u5730\u7F13\u5B58\u4EE5\u964D\u4F4E\u79FB\u52A8\u7AEF\u5185\u5B58\u538B\u529B\u3002`
    });
  }
  return issues;
}
function mergeRecordsWithTombstones(localList = [], remoteList = [], keyPath = "id") {
  const map = /* @__PURE__ */ new Map();
  for (const item of localList || []) {
    if (item && item[keyPath] != null) map.set(item[keyPath], item);
  }
  for (const remote of remoteList || []) {
    if (!remote || remote[keyPath] == null) continue;
    const key = remote[keyPath];
    const local = map.get(key);
    if (!local) {
      map.set(key, remote);
      continue;
    }
    const rTime = Number(remote.updatedAt) || 0;
    const lTime = Number(local.updatedAt) || 0;
    if (rTime > lTime) {
      map.set(key, remote);
    } else if (rTime === lTime && remote.deleted && !local.deleted) {
      map.set(key, remote);
    }
  }
  return [...map.values()];
}
function buildBackupPayload({ settings: settings2 = {}, tables: tables2 = {} }) {
  return {
    format: "folio-backup",
    version: 2,
    exportedAt: Date.now(),
    settings: {
      themeId: settings2.themeId,
      material: settings2.material,
      accent: settings2.accent,
      shelf: settings2.shelf,
      modules: settings2.modules,
      pins: settings2.pins,
      dockMeta: settings2.dockMeta,
      slots: settings2.slots
    },
    tables: tables2
  };
}

// src/views/actions.js
async function handleAuxAction(api, name, v) {
  if (name === "annual") {
    showAnnualLedger(api, api.books());
    return true;
  }
  if (name === "all-notes") {
    const notes = (await api.db?.all("notes").catch(() => []) || []).filter(
      (n) => n && n.kind !== "entry-lib" && !n.deleted
    );
    api.sheet(
      "\u5168\u90E8\u7B14\u8BB0\u4E0E\u6458\u5F55",
      notes.length ? notes.slice(-40).reverse().map(
        (n) => `<div class="fl-wb-card">
                <p>${esc(n.quote || "")}</p>
                ${n.text ? `<small class="fl-muted">\u6279\u6CE8\uFF1A${esc(n.text)}</small>` : ""}
              </div>`
      ).join("") : '<p class="fl-muted">\u6682\u65E0\u7B14\u8BB0\u3002\u5728\u9605\u8BFB\u9875\u5212\u9009\u6B63\u6587\u5373\u53EF\u5FEB\u901F\u6536\u85CF\u6216\u6279\u6CE8\u3002</p>'
    );
    return true;
  }
  if (name === "backup") {
    api.sheet(
      "\u5907\u4EFD\u4E0E\u8DE8\u8BBE\u5907\u540C\u6B65",
      `<div class="fl-col" style="gap:8px">
        <p class="fl-muted">\u5BFC\u51FA\u5305\u542B\u4E3B\u9898\u914D\u7F6E\u3001\u73AF\u5883\u5FEB\u7167\u3001\u4EBA\u8BBE\u79EF\u6728\u3001\u5267\u60C5\u7EBF\u3001\u7B14\u8BB0\u4E0E\u81EA\u5B9A\u4E49\u5206\u7C7B\u7684\u5B8C\u6574\u5907\u4EFD\u3002</p>
        ${btn("backup-export", "\u5BFC\u51FA .folio-backup.json", "fl-primary")}
        <input type="file" id="fl-backup-import" accept=".json" style="display:none">
        ${btn("backup-import-btn", "\u5BFC\u5165\u5E76\u6309\u65F6\u95F4\u6233\u5408\u5E76\u5907\u4EFD", "fl-soft")}
        ${btn("audit-beauty", "0-Token \u6837\u5F0F\u51B2\u7A81\u4F53\u68C0", "fl-soft")}
      </div>`
    );
    const modal = api.root.getElementById("fl-modal");
    const sheetEl = modal?.querySelector(".fl-sheet");
    if (sheetEl) {
      sheetEl.addEventListener("change", async (e) => {
        if (e.target.id !== "fl-backup-import") return;
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const parsed = JSON.parse(await file.text());
          if (parsed.format !== "folio-backup" || !parsed.tables) {
            throw new Error("\u4E0D\u662F\u6709\u6548\u7684 Folio \u5907\u4EFD\u6587\u4EF6");
          }
          for (const [table, remoteList] of Object.entries(parsed.tables)) {
            if (!Array.isArray(remoteList)) continue;
            const localList = await api.db?.all(table).catch(() => []) || [];
            const keyPath = table === "wordCache" ? "key" : "id";
            const merged = mergeRecordsWithTombstones(localList, remoteList, keyPath);
            for (const rec of merged) await api.db?.put(table, rec);
          }
          api.notify("\u5DF2\u5B8C\u6210\u65F6\u95F4\u6233\u5408\u5E76\u5BFC\u5165");
          api.close();
          api.draw();
        } catch (err) {
          api.notify(err?.message || "\u5BFC\u5165\u5931\u8D25");
        }
      });
      sheetEl.addEventListener("click", async (e) => {
        const act = e.target.closest("[data-act]")?.dataset.act;
        if (act === "backup-import-btn") {
          sheetEl.querySelector("#fl-backup-import")?.click();
        } else if (act === "backup-export") {
          e.stopPropagation();
          const tables2 = {};
          for (const t of ["folders", "notes", "snapshots", "personaSnippets", "plotArcs", "charMeta", "apiPool", "woMeta", "presetDrafts", "qrSets", "themeIndex"]) {
            tables2[t] = await api.db?.all(t).catch(() => []) || [];
          }
          const payload = buildBackupPayload({ settings: api.settings, tables: tables2 });
          const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `folio-backup-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.folio-backup.json`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1200);
          api.notify("\u5DF2\u5BFC\u51FA\u5907\u4EFD\u6587\u4EF6");
        } else if (act === "audit-beauty") {
          e.stopPropagation();
          const stylesText = [...document.querySelectorAll("style")].filter((s) => !s.id.startsWith("fl-")).map((s) => s.textContent || "").join("\n");
          const issues = auditBeautyConflicts(stylesText);
          api.notify(
            issues.length ? `\u4F53\u68C0\u53D1\u73B0 ${issues.length} \u9879\u63D0\u793A\uFF1A${issues[0].message}` : "\u4F53\u68C0\u901A\u8FC7\uFF0C\u672A\u53D1\u73B0\u5E38\u89C1\u6837\u5F0F\u51B2\u7A81\u3002"
          );
        }
      });
    }
    return true;
  }
  if (name === "dock-rename") {
    const meta = api.settings.dockMeta ??= {};
    const next = prompt("\u8F93\u5165\u65B0\u663E\u793A\u540D\u79F0\uFF08\u7559\u7A7A\u6062\u590D\u9ED8\u8BA4\uFF09", meta[v]?.alias || "");
    if (next !== null) {
      meta[v] = { ...meta[v] || {}, alias: next.trim() };
      api.save();
      api.draw();
      api.openDock?.();
    }
    return true;
  }
  if (name === "dock-hide") {
    const meta = api.settings.dockMeta ??= {};
    meta[v] = { ...meta[v] || {}, hidden: true };
    api.save();
    api.draw();
    api.openDock?.();
    return true;
  }
  if (name === "dock-reset-hidden") {
    if (api.settings.dockMeta) {
      for (const k of Object.keys(api.settings.dockMeta)) {
        delete api.settings.dockMeta[k].hidden;
      }
      api.save();
      api.openDock?.();
      api.notify("\u5DF2\u6062\u590D\u6240\u6709\u9690\u85CF\u5165\u53E3");
    }
    return true;
  }
  if (name === "storage") {
    const estimate = await navigator.storage?.estimate?.();
    api.sheet(
      "\u672C\u5730\u5B58\u50A8\u4E0E\u8BCA\u65AD",
      `<p>\u5F53\u524D\u7AD9\u70B9\u7528\u91CF \xB7 ${estimate?.usage != null ? (estimate.usage / 1048576).toFixed(1) + " MB" : "\u6D4F\u89C8\u5668\u672A\u63D0\u4F9B"}</p>` + line("orphans", "\u6E05\u7406\u65E0\u5F15\u7528\u7D20\u6750") + line("saver", api.settings.saveData ? "\u5173\u95ED\u7701\u6D41\u91CF\u6A21\u5F0F" : "\u5F00\u542F\u7701\u6D41\u91CF\u6A21\u5F0F") + line("diag-export", "\u5BFC\u51FA\u8131\u654F\u8BCA\u65AD\u62A5\u544A")
    );
    return true;
  }
  if (name === "diag-export") {
    const text = api.diag?.build?.("dev") || "{}";
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `folio-diag-${(/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-")}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
    api.notify("\u5DF2\u5BFC\u51FA\u8131\u654F\u8BCA\u65AD\u62A5\u544A");
    return true;
  }
  return false;
}

// src/views/controller.js
function controller(services) {
  const { root, host, bridge, settings: settings2, save, covers, db, notify: notify2, signal, diag, registry, tracker, tokenApplier } = services;
  const scroll = root.querySelector(".fl-body");
  const stage = root.querySelector("#fl-app");
  stage.innerHTML = '<aside class="fl-side fl-col"></aside><div id="fl-content"></div>';
  const side2 = stage.querySelector(".fl-side");
  const content = stage.querySelector("#fl-content");
  let lastSide, lastBar;
  const modal = root.querySelector("#fl-modal");
  const store = createStore(draw), { state } = store;
  const refreshCovers = () => covers.observe(root);
  let files = [], fileId, sequence = 0, heartbeatTimer = 0;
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
    workbenches.close();
    floatingPalette.close();
    inputCapsule.unmount();
    tracker?.resetIdle();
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
  function nativeFallback(key) {
    const run = nativeTarget(key);
    suspend();
    run();
  }
  function native(key) {
    if (key === "temp") return suspend();
    if (key === "off") return services.stop();
    const wbMap = { world: "worldbook", preset: "preset", api: "api", persona: "persona" };
    if (wbMap[key]) return workbenches.open(wbMap[key]);
    return nativeFallback(key);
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
      diag?.recordAction("open-chat", id);
      if (registry?.isEnabled("env-snapshot")) {
        const snapMod = await registry.load("env-snapshot", { db, context: services.context, settings: settings2, save, bus: services.bus });
        await snapMod?.applyCardBinding?.(id);
      }
      await workbenches.syncPersona();
      if (registry?.isEnabled("plot-director")) {
        const plotMod = await registry.load("plot-director", { db, context: services.context, settings: settings2, save, bus: services.bus });
        const res = await plotMod?.syncCurrent?.();
        inputCapsule.setGuideNode(res?.node || null);
      }
      draw();
      perf.attach();
      inputCapsule.render();
      tracker?.tick(id);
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
  async function togglePureReading() {
    const mod = await registry?.load("excerpt-studio", { db, context: services.context, settings: settings2, save, bus: services.bus });
    if (!mod) return notify2("\u4E66\u6458\u4E0E\u7EAF\u51C0\u9605\u8BFB\u6A21\u5757\u5DF2\u505C\u7528");
    const on = mod.togglePureReading();
    notify2(on ? "\u5DF2\u8FDB\u5165\u7EAF\u51C0\u9605\u8BFB\u6A21\u5F0F" : "\u5DF2\u9000\u51FA\u7EAF\u51C0\u9605\u8BFB\u6A21\u5F0F");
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
    nativeFallback,
    details: (id) => showDetails(api, id),
    favorite: async (id, wanted) => {
      await bridge.favorite(id, wanted);
      store.changed();
    },
    files: (id) => bridge.files(id),
    sheet,
    close,
    draw,
    dispatch: (act, el) => dispatch(act, el),
    refreshCovers,
    targets: () => dockTargets(settings2.dockMeta),
    openDock: () => showDock(api),
    openWorkbench: (tab, initialText = "") => workbenches.open(tab, initialText),
    openQrManager: () => qrBar.showManager(),
    togglePureReading,
    applyTheme: () => tokenApplier?.apply({ host, settings: settings2, stageMode: services.stageMode, reading: state.reading })
  };
  const shelf = createShelf(api);
  const workbenches = createWorkbenchHost(api);
  const floatingPalette = createFloatingPalette(api);
  const qrBar = createQrBar(api);
  const inputCapsule = createInputCapsule(api, qrBar);
  const perf = installPerfEngine({
    signal,
    diag,
    onHibernate: () => {
      tracker?.resetIdle();
      registry?.releaseAllCaches?.();
    },
    onWake: () => {
      if (state.active && state.reading) {
        const cur = services.context().characters?.[services.context().characterId]?.avatar;
        if (cur) tracker?.tick(cur);
      }
    }
  });
  installSelectionMenu({
    signal,
    isReading: () => state.active && state.reading,
    onAction: async (act, payload) => {
      if (act === "edit") openInlineEdit(api, payload);
      else if (act === "copy") {
        await navigator.clipboard?.writeText?.(payload.selectedText).catch(() => {
        });
        notify2("\u5DF2\u590D\u5236\u9009\u4E2D\u6587\u672C");
      } else if (act === "note") openQuickNote(api, payload);
      else if (act === "excerpt" || act === "redact") {
        await workbenches.open("excerpt");
        const ex = registry?.get("excerpt-studio");
        const body = root.querySelector("#fl-wb-body");
        if (ex?.render && body) ex.render(body, { initialText: payload.selectedText, api });
      }
    }
  });
  services.bus?.on("plot:updated", (arc) => {
    const node = arc?.nodes?.find((n) => n.id === arc.activeNodeId && !n.done) || null;
    inputCapsule.setGuideNode(node);
  });
  heartbeatTimer = setInterval(() => {
    if (!state.active || !state.reading || document.hidden) return;
    const cur = services.context().characters?.[services.context().characterId]?.avatar;
    if (cur) tracker?.tick(cur);
  }, 15e3);
  function draw() {
    if (signal.aborted || !state.active) return;
    diag?.recordRun("draw");
    const focus = root.activeElement;
    const cursor = focus?.id === "fl-shelf-query" ? [focus.selectionStart, focus.selectionEnd] : null;
    const top = scroll.scrollTop;
    host.dataset.flView = state.reading ? "reading" : "folio";
    api.applyTheme();
    const details = root.getElementById("fl-detail-stats");
    if (details) {
      const card = api.books().find((b) => b.id === details.dataset.flId);
      if (card) details.innerHTML = detailStats(card);
    }
    const shell = renderShell(api, shelf);
    if (lastSide !== shell.sidebar) {
      const sTop = side2.querySelector(".fl-scroll")?.scrollTop || 0;
      side2.innerHTML = lastSide = shell.sidebar;
      const sc = side2.querySelector(".fl-scroll");
      if (sc) sc.scrollTop = sTop;
    }
    if (!state.reading || lastBar !== shell.content) content.innerHTML = shell.content;
    lastBar = state.reading ? shell.content : void 0;
    shelf.afterRender();
    if (state.reading) inputCapsule.render();
    else inputCapsule.unmount();
    scroll.scrollTop = top;
    if (cursor) {
      const q = root.getElementById("fl-shelf-query");
      q?.focus({ preventScroll: true });
      q?.setSelectionRange(...cursor);
    }
    refreshCovers();
  }
  async function dispatch(action, el) {
    const [name, ...rest] = action.split(":"), v = rest.join(":");
    diag?.recordUi("act", name);
    if (name.startsWith("shelf-")) return shelf.action(name, v, el);
    if (name === "read") return readAction(api, v);
    if (name === "wb") return workbenches.open(v);
    if (name === "pure-reading") return togglePureReading();
    if (name === "native-fallback") return nativeFallback(v);
    if (name === "palette") return floatingPalette.open(v || "material");
    if (name === "close") return close();
    if (await handleAuxAction(api, name, v)) return;
    if (name === "go") {
      close();
      workbenches.close();
      if (state.reading) {
        bridge.refreshCounts();
        tracker?.resetIdle();
        registry?.get("env-snapshot")?.restoreGlobal?.().catch(() => {
        });
      }
      state.reading = false;
      state.page = Number(v);
      scroll.scrollTop = 0;
      return draw();
    }
    if (name === "quick") return store.set({ quick: v === "1" });
    if (name === "quickFav")
      return sheet("\u6536\u85CF\u89D2\u8272", api.books().filter((b) => b.fav).map((b) => line("details:" + b.id, esc(b.name))).join("") || "<p>\u6682\u672A\u6536\u85CF\u89D2\u8272</p>");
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
        await api.favorite(v, !api.books().find((x) => x.id === v).fav);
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
      if (n === sequence) sheet("\u5207\u6362\u5B58\u6863", files.map((f, i) => line("file:" + i, esc(f))).join("") || "<p>\u6682\u65E0\u5176\u4ED6\u5B58\u6863</p>");
      return;
    }
    if (name === "file") return open(fileId, files[Number(v)]);
    if (name === "dock") return showDock(api);
    if (name === "launch") {
      const item = api.targets().find((x) => x.key === v);
      if (!item) return showDock(api);
      item.run();
      return;
    }
    if (name === "pin") {
      if (settings2.pins.includes(v)) settings2.pins = settings2.pins.filter((x) => x !== v);
      else if (settings2.pins.length < 8) settings2.pins.push(v);
      else throw Error("\u6700\u591A\u56FA\u5B9A 8 \u4E2A\u5165\u53E3");
      save();
      draw();
      return showDock(api);
    }
    if (name === "dark") {
      settings2.themeId = settings2.themeId === "ink" ? "paper" : "ink";
      delete settings2.accent;
      save();
      draw();
      return;
    }
    if (name === "safe") {
      const url = new URL(location.href);
      url.searchParams.set("fl_safe", "1");
      return sheet("\u5B89\u5168\u6A21\u5F0F", `<p>\u4E0B\u6B21\u4EE5\u6B64\u5730\u5740\u8FDB\u5165\u5C06\u8DF3\u8FC7 Folio\u3002\u5220\u9664 fl_safe \u53C2\u6570\u540E\u6062\u590D\u3002</p><a class="fl-safe" href="${esc(url.href)}">\u4EE5\u539F\u751F\u6A21\u5F0F\u91CD\u65B0\u52A0\u8F7D</a>`);
    }
    if (name === "orphans") {
      const n = await db.cleanOrphans();
      close();
      return notify2("\u5DF2\u6E05\u7406 " + n + " \u4EFD\u65E0\u5F15\u7528\u7D20\u6750");
    }
    if (name === "saver") {
      settings2.saveData = !settings2.saveData;
      save();
      close();
    }
  }
  const report = (error) => {
    diag?.recordError("ui", error);
    if (!signal.aborted) notify2(error?.message || String(error));
  };
  const suppress = gestures(root, host, signal, dispatch);
  root.addEventListener("click", (e) => {
    if (suppress()) {
      e.preventDefault();
      return;
    }
    if (e.target.matches(".fl-overlay")) return close();
    const el = e.target.closest("[data-act]");
    if (el) dispatch(el.dataset.act, el).catch(report);
  }, { signal });
  const input = (e) => {
    const el = e.target;
    if (el.id === "fl-quick-filter") {
      if (e.type === "input") filterQuick(api, el.value);
      return;
    }
    if (!el.hasAttribute("data-fl-shelf")) return;
    if (el.matches("select,[type=file],[type=checkbox]") !== (e.type === "change")) return;
    Promise.resolve().then(() => shelf.input(el)).catch(report);
  };
  for (const event of ["input", "change"]) root.addEventListener(event, input, { signal });
  root.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.key === "Escape") {
      if (modal.childElementCount) close();
      else if (workbenches.isOpen()) workbenches.close();
      else if (floatingPalette.isOpen()) floatingPalette.close();
      else if (state.reading) dispatch("go:1").catch(report);
      else if (state.active) suspend();
    }
  }, { signal });
  signal.addEventListener("abort", () => {
    clearInterval(heartbeatTimer);
    workbenches.destroy();
    floatingPalette.close();
    inputCapsule.unmount();
    perf.destroy();
    shelf.destroy();
    store.destroy();
  }, { once: true });
  qrBar.load().catch(() => {
  });
  return { resume, changed: () => store.changed(), state, draw, rescan: () => {
    perf.attach();
    draw();
  } };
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
  const cssUrl = new URL("./style.css", import.meta.url);
  cssUrl.searchParams.set("v", "0.2.0-dev.1");
  link.href = cssUrl.href;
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
  const bus = s.bus = createEventBus();
  const registry = s.registry = createModuleRegistry({ settings: settings2, save, bus });
  const tracker = s.tracker = createTracker({ db, onUpdate: () => s.ui?.changed() });
  const tokenApplier = s.tokenApplier = createTokenApplier();
  const themeBinding = s.themeBinding = createThemeBinding({ db, notify });
  const diag = s.diag = createDiagnostics({
    version: "0.2.0-dev.1",
    getEnv: () => {
      const ctx = context();
      return {
        host: window.__TAURI_RUNNING__ ? "TauriTavern" : "SillyTavern",
        hostVersion: ctx?.version || ctx?.versionName || document.getElementById("version_display")?.textContent?.trim() || "unknown",
        viewport: `${window.innerWidth}x${window.innerHeight}`,
        mobileViewport: window.innerWidth < 1024,
        renderPath: s.ui?.state.reading ? "reading" : "folio",
        theme: settings2.themeId || "paper",
        material: settings2.material || "liquid"
      };
    },
    getCounts: () => ({
      books: s.bridge?.books?.().length || 0,
      folders: folders?.length || 0,
      modulesLoaded: registry.list().filter((m) => m.loaded).length
    }),
    getFlags: () => ({
      enabled: Boolean(settings2.enabled),
      modules: { ...settings2.modules || {} }
    })
  });
  bus.setErrorHandler((ev, err) => diag.recordError(`bus:${ev}`, err));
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
    bus,
    registry,
    tracker,
    diag,
    tokenApplier,
    themeBinding,
    stop: () => setEnabled(false),
    stageMode: installStage(signal, stage_default)
  });
  window.__ST_FOLIO__.diag = diag;
  installDiagBall({ diag, onRescan: () => s.ui?.rescan?.(), notify, signal });
  s.ui.resume();
  Promise.resolve(tracker.start()).catch(() => {
  });
  Promise.resolve(bridge.start()).catch((err) => notify(err.message));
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
  const shells = matches.filter((x) => !/(?:^|-)Pie-FontManager$/i.test(x));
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
  if (matches.some((x) => /(?:^|-)Pie-FontManager$/i.test(x)))
    notify("\u5DF2\u4FDD\u7559\u72EC\u7ACB\u5B57\u4F53\u6392\u7248\u6269\u5C55\u7684\u6837\u5F0F");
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
  s.registry?.destroyAll();
  s.tracker?.destroy();
  s.tokenApplier?.destroy();
  s.themeBinding?.destroy();
  s.bus?.clear();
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
    version: "0.2.0-dev.1"
  };
  try {
    const ctx = context();
    if (ctx.extensionSettings?.st_folio?.enabled === false) {
      updateSwitch(false);
      teardown();
      return;
    }
    s.uninstall = installGuards({ context, notify });
    const begin = () => setup(s).catch((err) => {
      if (session !== s) return;
      console.error("[Folio]", err);
      teardown();
      notify(err.message || "\u65E0\u6CD5\u52A0\u8F7D\uFF0C\u5DF2\u9000\u56DE\u539F\u751F\u9152\u9986");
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
  } catch (err) {
    teardown();
    console.error("[Folio]", err);
  }
}
activate();
export {
  activate,
  disable
};
