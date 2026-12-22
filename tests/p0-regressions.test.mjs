import test from "node:test";
import assert from "node:assert/strict";
import "fake-indexeddb/auto";
import { openDB } from "../src/core/db.js";
import { installStage } from "../src/adapters/stage.js";
import { dockTargets } from "../src/adapters/native.js";
import { renderSafeMarkdown } from "../src/views/safe-markdown.js";
import { slicePage } from "../src/views/bookshelf/pager.js";

test("P0-04: TauriTavern stage toggles fl-tt-cover on html/body and restores on abort", (t) => {
  const htmlClasses = new Set();
  const bodyClasses = new Set();
  let metaColor = "#ffffff";
  const old = [globalThis.document, globalThis.window];
  globalThis.window = { __TAURI_RUNNING__: true };
  globalThis.document = {
    createElement: () => ({ remove() {} }),
    head: { append() {} },
    querySelector: () => ({
      getAttribute: () => metaColor,
      setAttribute: (_, v) => (metaColor = v),
    }),
    documentElement: {
      style: { backgroundColor: "#111111" },
      classList: { toggle: (c, on) => (on ? htmlClasses.add(c) : htmlClasses.delete(c)) },
    },
    body: {
      style: { backgroundColor: "#111111" },
      classList: { toggle: (c, on) => (on ? bodyClasses.add(c) : bodyClasses.delete(c)) },
    },
  };
  t.after(() => {
    [globalThis.document, globalThis.window] = old;
  });

  const ac = new AbortController();
  const render = installStage(ac.signal, "");
  render(true, false, true, "#131820");
  assert.ok(htmlClasses.has("fl-tt-cover"));
  assert.ok(bodyClasses.has("fl-tt-cover"));
  assert.equal(globalThis.document.documentElement.style.backgroundColor, "#131820");
  assert.equal(metaColor, "#131820");

  ac.abort();
  assert.ok(!htmlClasses.has("fl-tt-cover"));
  assert.ok(!bodyClasses.has("fl-tt-cover"));
  assert.equal(globalThis.document.documentElement.style.backgroundColor, "#111111");
  assert.equal(metaColor, "#ffffff");
});

test("P0-05: dockTargets filters hidden, wand_container, wrappers, and raw DOM IDs", (t) => {
  const makeEl = ({
    id = "",
    cls = "",
    tagName = "BUTTON",
    title = "",
    text = "",
    hidden = false,
    ariaHidden = null,
    display = "inline-flex",
    hasChildBtn = false,
    parent = null,
  }) => ({
    id,
    className: cls,
    tagName,
    title,
    textContent: text,
    hidden,
    isConnected: true,
    parentElement: parent,
    classList: { contains: () => false },
    getAttribute: (name) => (name === "aria-hidden" ? ariaHidden : null),
    matches: (sel) => (sel.includes("[hidden]") && hidden) || false,
    closest: () => null,
    querySelector: () => (hasChildBtn ? {} : null),
    getBoundingClientRect: () => ({ width: 32, height: 32 }),
    click() {},
    __cs: { display, visibility: "visible", opacity: "1", position: "static" },
  });

  const candidates = [
    makeEl({ id: "leftNavDrawerIcon" }),
    makeEl({ id: "foo_wand_container", text: "杂项容器" }),
    makeEl({ id: "hiddenBtn", title: "隐藏按钮", display: "none" }),
    makeEl({ id: "ariaHiddenBtn", title: "无障碍隐藏", ariaHidden: "true" }),
    makeEl({ id: "wrapperDiv", tagName: "DIV", title: "外壳", hasChildBtn: true }),
    makeEl({ id: "my_raw_english_id", text: "my_raw_english_id" }),
    makeEl({ id: "WIDrawerIcon" }),
    makeEl({ id: "hidden_by_meta", title: "已隐藏插件" }),
  ];

  const old = [globalThis.document, globalThis.getComputedStyle];
  globalThis.document = {
    body: { offsetWidth: 390 },
    querySelectorAll: () => candidates,
  };
  globalThis.getComputedStyle = (el) => el.__cs;
  t.after(() => {
    [globalThis.document, globalThis.getComputedStyle] = old;
  });

  const items = dockTargets({
    leftNavDrawerIcon: { alias: "预设中心" },
    hidden_by_meta: { hidden: true },
  });
  assert.deepEqual(
    items.map((x) => [x.key, x.label]),
    [
      ["leftNavDrawerIcon", "预设中心"],
      ["WIDrawerIcon", "世界书"],
    ],
  );
});

test("P0-09: renderSafeMarkdown renders headings/rules/bold cleanly and escapes XSS", () => {
  const md = "### 章节标题\n---\n**加粗** 与 <script>alert(1)</script>\n- 条目一";
  const html = renderSafeMarkdown(md);
  assert.doesNotMatch(html, /###|---|<script>/);
  assert.match(html, /<h4 class="fl-md-h">章节标题<\/h4>/);
  assert.match(html, /<hr class="fl-hr">/);
  assert.match(html, /<strong>加粗<\/strong>/);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.match(html, /<li>条目一<\/li>/);
});

test("P0-10: slicePage paginates 12/24/36/48/60/all and clamps out-of-range page numbers", () => {
  const items = Array.from({ length: 50 }, (_, i) => i + 1);
  const p1 = slicePage(items, 1, 12);
  assert.equal(p1.totalPages, 5);
  assert.equal(p1.items.length, 12);
  const pClamp = slicePage(items, 99, 24);
  assert.equal(pClamp.page, 3);
  assert.deepEqual(pClamp.items, [49, 50]);
  const pAll = slicePage(items, 2, 0);
  assert.equal(pAll.page, 1);
  assert.equal(pAll.totalPages, 1);
  assert.equal(pAll.items.length, 50);
});

test("DB version regression: openDB upgrades v1 and opens existing v2 without VersionError", async () => {
  const scope = "ver-test-" + Date.now();
  await new Promise((resolve, reject) => {
    const req = indexedDB.open("FolioDB:" + scope, 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore("assets", { keyPath: "hash" }).createIndex("refCount", "refCount");
    };
    req.onsuccess = () => {
      req.result.close();
      resolve();
    };
    req.onerror = () => reject(req.error);
  });
  const upgraded = await openDB(scope);
  await upgraded.put("sessions", { id: "2026-12-22", ms: 60000, words: 100, chars: {} });
  upgraded.close();

  const reopened = await openDB(scope);
  const row = await reopened.get("sessions", "2026-12-22");
  assert.equal(row.words, 100);
  reopened.close();
});
