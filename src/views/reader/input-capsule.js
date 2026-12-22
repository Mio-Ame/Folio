// Lightweight companion strip mounted above #send_form in reading stage:
// displays active Plot Director guide pill, collapsible QR strip, and quick tool buttons (including Reroll).
import { esc } from "../ui.js";

export function createInputCapsule(api, qrBar) {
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

    const guideHtml = guideNode
      ? `<button type="button" class="fl-aux-guide" data-aux="plot">引导中 · ${esc(guideNode.title)}</button>`
      : "";

    const qrStrip = qrExpanded
      ? `<div class="fl-aux-qr">${qrItems
          .map((it) => `<button type="button" class="fl-aux-chip" data-aux="qr-send:${esc(it.id)}">${esc(it.label)}</button>`)
          .join("")}</div>`
      : "";

    el.innerHTML = `${guideHtml}${qrStrip}
      <div class="fl-aux-tools">
        <button type="button" class="fl-aux-chip" data-aux="qr-toggle">快捷回复${qrExpanded ? " ▾" : ""}</button>
        <button type="button" class="fl-aux-chip" data-aux="reroll" title="重新生成">重 Roll</button>
        <button type="button" class="fl-aux-chip" data-aux="persona">人设</button>
        <button type="button" class="fl-aux-chip" data-aux="plot">剧情</button>
        <button type="button" class="fl-aux-chip" data-aux="dock">收纳</button>
        <button type="button" class="fl-aux-chip" data-aux="pure">纯净</button>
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
