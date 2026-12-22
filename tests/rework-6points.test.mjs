import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { dockTargets, applyDockHiddenOriginals } from "../src/adapters/native.js";
import { installWelcomeGuard } from "../src/adapters/welcome-guard.js";
import { createApiTab } from "../src/views/workbench/api-tab.js";
import { createWorldbookTab } from "../src/views/workbench/worldbook-tab.js";
import { readAction } from "../src/views/reading.js";

test("Fix 1: reading control button opens 5-Tab workbench directly (no secondary menu)", async () => {
  let opened = "";
  await readAction({ openWorkbench: (tab) => (opened = tab) }, "controls");
  assert.equal(opened, "worldbook");
});

test("Fix 1: API tab performs real read/write to host settings and DOM", () => {
  const events = [];
  const srcSelect = {
    value: "openai",
    dispatchEvent: (e) => events.push(["src", e.type]),
  };
  const urlInput = {
    value: "",
    dispatchEvent: (e) => events.push(["url", e.type]),
  };
  const modelSelect = {
    value: "",
    options: [],
    append(opt) {
      this.options.push(opt);
    },
    dispatchEvent: (e) => events.push(["model", e.type]),
  };
  const oldDoc = globalThis.document;
  globalThis.document = {
    querySelector: (sel) => {
      if (sel === "#chat_completion_source") return srcSelect;
      if (sel === "#custom_api_url_text") return urlInput;
      if (sel === "#model_custom_select") return modelSelect;
      return null;
    },
    createElement: () => ({ value: "", textContent: "" }),
  };
  try {
    let saved = 0;
    const ctx = { chatCompletionSettings: {}, saveSettingsDebounced: () => saved++ };
    const apiTab = createApiTab({ context: () => ctx });
    apiTab.writeProvider("custom", ctx);
    apiTab.writeBaseUrl("https://proxy.example.com/v1", ctx);
    apiTab.writeModel(
      { selectId: "#model_custom_select", settingModel: "custom_model" },
      "my-model-v1",
      ctx,
    );
    assert.equal(ctx.chatCompletionSettings.chat_completion_source, "custom");
    assert.equal(ctx.chatCompletionSettings.custom_url, "https://proxy.example.com/v1");
    assert.equal(ctx.chatCompletionSettings.custom_model, "my-model-v1");
    assert.equal(modelSelect.value, "my-model-v1");
    assert.equal(saved, 3);
  } finally {
    globalThis.document = oldDoc;
  }
});

test("Fix 1: Worldbook tab loads and writes entries directly via ST API", async () => {
  const calls = [];
  const oldFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    calls.push([url, JSON.parse(init.body)]);
    if (url === "/api/worldinfo/get") {
      return new Response(
        JSON.stringify({
          entries: {
            "0": { uid: 0, comment: "设定甲", key: ["甲"], content: "原文", constant: false, disable: false, position: 0, depth: 4 },
          },
        }),
        { status: 200 },
      );
    }
    return new Response("OK", { status: 200 });
  };
  try {
    const wb = createWorldbookTab({ context: () => ({ getRequestHeaders: () => ({}) }) });
    await wb.loadBook("测试书");
    await wb.saveBook("测试书", {
      entries: { "0": { uid: 0, comment: "设定甲", key: ["甲"], content: "已修改", constant: true, disable: false, position: 4, depth: 2 } },
    });
    assert.equal(calls[0][0], "/api/worldinfo/get");
    assert.equal(calls[1][0], "/api/worldinfo/edit");
    assert.equal(calls[1][1].data.entries["0"].content, "已修改");
    assert.equal(calls[1][1].data.entries["0"].constant, true);
  } finally {
    globalThis.fetch = oldFetch;
  }
});

test("Fix 2: performance invariants (#chat zero backdrop-filter, blur 12-16px, zero body subtree observer)", () => {
  const stageCss = fs.readFileSync("src/styles/stage.css", "utf8");
  const chatBlock = (stageCss.match(/body\.fl-shell\.fl-reading #sheld #chat\s*\{([^}]*)\}/)?.[1] || "").replace(/\/\*[\s\S]*?\*\//g, "");
  assert.doesNotMatch(chatBlock, /backdrop-filter/);
  assert.match(chatBlock, /contain:\s*layout style/);

  const tokensCss = fs.readFileSync("src/styles/tokens.css", "utf8");
  const blurVal = Number(tokensCss.match(/--fl-card-blur:\s*(\d+)px/)?.[1]);
  assert.ok(blurVal >= 12 && blurVal <= 16, `Expected blur in 12-16px, got ${blurVal}`);

  const modalsCss = fs.readFileSync("src/styles/modals.css", "utf8");
  assert.doesNotMatch(modalsCss, /\.fl-body\s+\.fl-profile\s+\.fl-line\s*\{\s*justify-content:\s*center/);

  const srcFiles = ["src/adapters/welcome-guard.js", "src/views/controller.js", "src/extension.js"];
  for (const f of srcFiles) {
    const codeOnly = fs.readFileSync(f, "utf8").replace(/\/\/.*$/gm, "");
    assert.doesNotMatch(codeOnly, /subtree\s*:\s*true/);
  }
});

test("Fix 4: welcome-guard exits reading mode on .welcomePanel or closed chat", () => {
  let exits = 0;
  let clickHandler;
  const oldDoc = globalThis.document;
  globalThis.document = {
    getElementById: (id) =>
      id === "chat" ? { querySelector: (s) => (s === ".welcomePanel" ? {} : null) } : null,
    addEventListener: (ev, fn) => {
      if (ev === "click") clickHandler = fn;
    },
    removeEventListener: () => {},
  };
  try {
    const ac = new AbortController();
    const guard = installWelcomeGuard({
      context: () => ({ characterId: 0 }),
      isReading: () => true,
      onExitToFolio: () => exits++,
      signal: ac.signal,
    });
    guard.checkNow();
    assert.equal(exits, 1);

    let prevented = false;
    clickHandler({
      target: { closest: (s) => (s === "#option_close_chat" ? {} : null) },
      preventDefault: () => (prevented = true),
      stopPropagation: () => {},
    });
    assert.equal(prevented, true);
    assert.equal(exits, 2);
    ac.abort();
  } finally {
    globalThis.document = oldDoc;
  }
});

test("Fix 5: dockTargets collects collapsed #extensionsMenu items and 3rd-party fixed balls", () => {
  const menuItem = {
    id: "ext_demo_item",
    className: "list-group-item",
    textContent: "快速总结",
    style: {},
    isConnected: true,
    matches: (s) => s.includes("list-group-item"),
    querySelector: () => null,
    closest: () => null,
    getAttribute: () => null,
    click() {},
  };
  const thirdPartyClasses = new Set();
  const thirdPartyBall = {
    id: "ext-corner-ball",
    className: "helper-ball",
    title: "助手球",
    textContent: "助",
    style: {},
    isConnected: true,
    classList: {
      contains: (c) => thirdPartyClasses.has(c),
      toggle: (c, on) => (on ? thirdPartyClasses.add(c) : thirdPartyClasses.delete(c)),
    },
    matches: () => false,
    querySelector: () => null,
    closest: () => null,
    getAttribute: () => null,
    getBoundingClientRect: () => ({ width: 44, height: 44 }),
    click() {},
  };
  const folioBall = {
    id: "fl-diag-ball",
    className: "fl-floating-ball",
    title: "Folio 诊断",
    style: {},
    matches: () => false,
    closest: () => null,
    getAttribute: () => null,
  };
  const old = [globalThis.document, globalThis.getComputedStyle];
  globalThis.document = {
    body: { offsetWidth: 390, children: [thirdPartyBall, folioBall] },
    querySelectorAll: (sel) => (sel === "#extensionsMenu > *" ? [menuItem] : []),
  };
  globalThis.getComputedStyle = () => ({ position: "fixed", display: "flex", visibility: "visible" });
  try {
    const items = dockTargets({});
    assert.deepEqual(
      items.map((i) => [i.key, i.label, i.canHideOriginal]),
      [
        ["ext_demo_item", "快速总结", false],
        ["ext-corner-ball", "助手球", true],
      ],
    );
    applyDockHiddenOriginals({ "ext-corner-ball": { hideOriginal: true } });
    assert.ok(thirdPartyClasses.has("fl-dock-hidden-orig"));
  } finally {
    [globalThis.document, globalThis.getComputedStyle] = old;
  }
});

test("Hotfix: workbench pointer-events, Escape close, tab clipping, Hero seam, and dark mode contrast", () => {
  const readingCss = fs.readFileSync("src/styles/reading.css", "utf8");
  assert.match(readingCss, /\.fl-wb-backdrop,\s*\.fl-wb-drawer\)\s*\{\s*pointer-events:\s*auto/);

  const drawerJs = fs.readFileSync("src/views/workbench/drawer.js", "utf8");
  assert.match(drawerJs, /addEventListener\?\.\("keydown",\s*onWindowKeyDown/);
  assert.match(drawerJs, /removeEventListener\?\.\("keydown",\s*onWindowKeyDown/);

  const homeJs = fs.readFileSync("src/views/home.js", "utf8");
  assert.doesNotMatch(homeJs, /cover\(b,\s*"fl-halo"\)/);
  assert.match(homeJs, /class="fl-halo"/);

  const tokensCss = fs.readFileSync("src/styles/tokens.css", "utf8");
  assert.match(tokensCss, /--fl-accent:\s*#6cb4f5/);
  assert.match(tokensCss, /--fl-bg-popup:\s*rgba\(22,\s*28,\s*38,\s*0\.92\)/);

  const polishCss = fs.readFileSync("src/styles/polish.css", "utf8");
  assert.match(polishCss, /background:\s*rgba\(0,\s*0,\s*0,\s*0\.56\)/);
  assert.match(polishCss, /\.fl-art\.fl-img-ok \.fl-letter\s*\{\s*display:\s*none/);
  assert.match(polishCss, /\.fl-wb-tabs\s*\{[^}]*flex:\s*none/);
});
