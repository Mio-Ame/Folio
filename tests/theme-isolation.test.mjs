import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { installStage } from "../src/adapters/stage.js";
import { renderShell } from "../src/views/shell.js";

function makeClassList(initial = []) {
  const set = new Set(initial);
  return {
    set,
    toggle(c, on) {
      if (on) set.add(c);
      else set.delete(c);
    },
    has(c) {
      return set.has(c);
    },
  };
}

test("installStage non-destructively suppresses #custom-style, re-applies on head mutation, and restores on passThrough/exit/abort", (t) => {
  const htmlClasses = makeClassList();
  const bodyClasses = makeClassList(["host-class"]);
  const headChildren = [];
  let observerCb = null;
  let observerDisconnected = 0;

  const customStyle = {
    id: "custom-style",
    disabled: false,
    textContent: "#chat .mes_text { color: #000 !important; }",
  };
  let currentCustomStyle = customStyle;

  const head = {
    get lastElementChild() {
      return headChildren[headChildren.length - 1] || null;
    },
    append(el) {
      const idx = headChildren.indexOf(el);
      if (idx >= 0) headChildren.splice(idx, 1);
      headChildren.push(el);
    },
  };

  const oldDoc = globalThis.document;
  const oldWin = globalThis.window;
  const oldMO = globalThis.MutationObserver;

  globalThis.window = {};
  globalThis.MutationObserver = class {
    constructor(cb) {
      observerCb = cb;
    }
    observe(target, opts) {
      assert.equal(target, head);
      assert.deepEqual(opts, { childList: true });
    }
    disconnect() {
      observerDisconnected++;
    }
  };
  globalThis.document = {
    documentElement: { classList: htmlClasses, style: {} },
    body: { classList: bodyClasses, style: {} },
    head,
    getElementById: (id) => (id === "custom-style" ? currentCustomStyle : null),
    querySelector: () => null,
    createElement: () => ({
      id: "",
      textContent: "",
      remove() {
        const idx = headChildren.indexOf(this);
        if (idx >= 0) headChildren.splice(idx, 1);
      },
    }),
  };
  t.after(() => {
    globalThis.document = oldDoc;
    globalThis.window = oldWin;
    globalThis.MutationObserver = oldMO;
  });

  const ac = new AbortController();
  const render = installStage(ac.signal, "/* stage */");

  // Default paper mode dark: disables #custom-style without mutating textContent.
  render(true, true, true, "#131820", { passThrough: false, sidebarCollapsed: false });
  assert.equal(customStyle.disabled, true);
  assert.equal(customStyle.textContent, "#chat .mes_text { color: #000 !important; }");
  assert.ok(htmlClasses.has("fl-paper-mode"));
  assert.ok(htmlClasses.has("fl-paper-dark"));
  assert.ok(!htmlClasses.has("fl-paper-light"));
  assert.equal(head.lastElementChild.id, "fl-stage-style");

  // Switch to light mode.
  render(true, true, false, "#eef4fb", { passThrough: false, sidebarCollapsed: true });
  assert.ok(htmlClasses.has("fl-paper-light"));
  assert.ok(!htmlClasses.has("fl-paper-dark"));
  assert.ok(bodyClasses.has("fl-side-collapsed"));

  // Simulate host replacing/appending a fresh #custom-style at head tail.
  const replacementStyle = { id: "custom-style", disabled: false, textContent: "body{}" };
  currentCustomStyle = replacementStyle;
  head.append(replacementStyle);
  assert.equal(head.lastElementChild, replacementStyle);
  observerCb();
  assert.equal(replacementStyle.disabled, true);
  assert.equal(head.lastElementChild.id, "fl-stage-style");

  // Toggle passThrough ON: restores custom-style and clears paper classes.
  render(true, true, true, "#131820", { passThrough: true, sidebarCollapsed: false });
  assert.equal(customStyle.disabled, false);
  assert.equal(replacementStyle.disabled, false);
  assert.ok(!htmlClasses.has("fl-paper-mode"));
  assert.ok(!htmlClasses.has("fl-paper-dark"));
  assert.ok(!htmlClasses.has("fl-paper-light"));
  assert.ok(!bodyClasses.has("fl-side-collapsed"));
  assert.ok(observerDisconnected >= 1);

  // Re-enable paper mode, then abort: restores cleanly.
  render(true, true, true, "#131820", { passThrough: false, sidebarCollapsed: true });
  assert.equal(replacementStyle.disabled, true);
  ac.abort();
  assert.equal(replacementStyle.disabled, false);
  assert.ok(!htmlClasses.has("fl-paper-mode"));
  assert.ok(!bodyClasses.has("fl-shell"));
  assert.ok(!bodyClasses.has("fl-side-collapsed"));
  assert.ok(bodyClasses.has("host-class"));
  assert.equal(headChildren.find((el) => el.id === "fl-stage-style"), undefined);
});

test("stage.css isolates SmartTheme variables, keeps iframe light color-scheme, removes backdrop-filter, and exempts card widgets", () => {
  const stageCss = fs.readFileSync("src/styles/stage.css", "utf8");
  assert.match(stageCss, /html\.fl-paper-mode\.fl-paper-light\s*\{/);
  assert.match(stageCss, /html\.fl-paper-mode\.fl-paper-dark\s*\{/);
  assert.match(stageCss, /--SmartThemeBodyColor:\s*var\(--fl-read-text\)\s*!important/);
  assert.match(stageCss, /--SmartThemeChatTintColor:\s*var\(--fl-read-bg\)\s*!important/);
  assert.match(stageCss, /--SmartThemeBlurTintColor:\s*var\(--fl-read-surface\)\s*!important/);
  assert.match(stageCss, /html\.fl-paper-mode iframe\s*\{\s*color-scheme:\s*only light;/);
  assert.match(stageCss, /:is\(#chat,\s*#send_form,\s*#form_sheld,\s*#chat \.mes\)\s*\{\s*backdrop-filter:\s*none\s*!important;/);
  assert.match(stageCss, /\.mes_text :is\(p,\s*li,\s*blockquote\):not\(\[style\]\):not\(\[style\] \*\):not\(details \*\):not\(table \*\)/);
  assert.doesNotMatch(stageCss, /#chat\s*>\s*\.mes/);

  const sendFormBlock = (stageCss.match(/body\.fl-shell\.fl-reading #sheld #send_form\s*\{([^}]*)\}/)?.[1] || "");
  assert.doesNotMatch(sendFormBlock, /backdrop-filter/);
});

test("sidebar replaces oversized Folio logo with compact functional header and keeps all 4 direct reading workbench buttons", () => {
  const card = { id: "a.png", name: "测试角色", words: 12, floors: 2, tokens: 30 };
  const api = {
    state: { reading: true, page: 1, quick: false },
    settings: { themeId: "ink", sideCollapsed: true, pins: [] },
    context: () => ({ name1: "旅行者", characters: [{ avatar: card.id }], characterId: 0 }),
    books: () => [card],
    targets: () => [],
  };
  const { sidebar, content } = renderShell(api);
  assert.doesNotMatch(sidebar, /fl-logo/);
  assert.doesNotMatch(sidebar, />Folio</);
  assert.match(sidebar, /fl-side-head/);
  assert.match(sidebar, /data-act="wb:persona"/);
  assert.match(sidebar, /旅行者/);
  assert.match(sidebar, /data-act="read:switch"/);
  assert.match(sidebar, /data-act="side-toggle"/);
  for (const act of ["wb:worldbook", "wb:preset", "wb:api", "wb:persona", "side-toggle"]) {
    assert.ok(content.includes(`data-act="${act}"`), `Missing ${act} in reading bar`);
  }
});
