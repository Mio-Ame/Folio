import test from "node:test";
import assert from "node:assert/strict";
import { conflicts } from "../src/adapters/native.js";
import { installStage } from "../src/adapters/stage.js";
import { enableSwitch } from "../src/adapters/enable.js";
import { renderShell } from "../src/views/shell.js";
import { detailStats, readAction } from "../src/views/reading.js";

function host(t, doc) {
  const old = [globalThis.document, globalThis.window];
  globalThis.document = doc;
  globalThis.window = {};
  t.after(() => {
    [globalThis.document, globalThis.window] = old;
  });
}

test("shell conflicts match prefixed extension names but not similarly named copies", (t) => {
  const slugs = [
    "SillyTavern-RedBird-Tools",
    "ST-MATE",
    "my-pie-fontmanager",
    "notst-mate",
    "redbird-tools-copy",
  ];
  host(t, {
    querySelectorAll: () =>
      slugs.map((name) => ({
        src:
          "https://host/scripts/extensions/third-party/" + name + "/index.js",
      })),
    querySelector: () => null,
  });
  assert.deepEqual(conflicts(), slugs.slice(0, 3));
});

test("native stage switches from browsing to reading without touching chat nodes, cleans up both modes", (t) => {
  const classes = new Set(["host-class"]);
  let mounted;
  host(t, {
    createElement: () => ({
      remove() {
        mounted = null;
      },
    }),
    head: {
      append(el) {
        mounted = el;
      },
    },
    body: {
      classList: {
        toggle(c, on) {
          if (on) classes.add(c);
          else classes.delete(c);
        },
      },
    },
  });
  const controller = new AbortController();
  const render = installStage(controller.signal, "test");
  render(true, false, false);
  assert.equal(mounted.id, "fl-stage-style");
  assert.deepEqual([...classes], ["host-class", "fl-shell", "fl-paper-base"]);
  render(true, true, true);
  assert.ok(
    classes.has("fl-reading") &&
      classes.has("fl-ink-base") &&
      !classes.has("fl-paper-base"),
  );
  render(false, false, false);
  assert.deepEqual([...classes], ["host-class"]);
  render(true, true, false);
  controller.abort();
  assert.equal(mounted, null);
  assert.deepEqual([...classes], ["host-class"]);
});

test("the native enable switch is reusable, with one current callback", (t) => {
  const inserted = [];
  host(t, {
    getElementById: (id) =>
      id === "extensions_settings"
        ? { prepend: (el) => inserted.push(el) }
        : inserted[0]?.child,
    createElement: () => ({
      append(child) {
        this.child = child;
      },
    }),
  });
  const calls = [];
  enableSwitch(false, () => assert.fail());
  enableSwitch(true, (x) => calls.push(x));
  assert.equal(inserted.length, 1);
  const box = inserted[0].child;
  assert.ok(box.checked);
  box.checked = false;
  box.onchange();
  assert.deepEqual(calls, [false]);
});

test("reader exposes all controls and only current-save counts, details separate branch totals", () => {
  const card = {
    id: "a.png",
    name: "A <b>",
    words: 6,
    floors: 3,
    tokens: 20,
    allWords: 153,
    allFloors: 4,
    allTokens: 231,
  };
  const api = {
    state: { reading: true, page: 1 },
    context: () => ({ characters: [{ avatar: card.id }], characterId: 0 }),
    books: () => [card],
  };
  const { content, sidebar } = renderShell(api);
  for (const action of [
    "go:1",
    "read:switch",
    "wb:worldbook",
    "wb:preset",
    "wb:api",
    "wb:persona",
    "read:toc",
    "palette",
  ])
    assert.ok(content.includes('data-act="' + action + '"'));
  assert.match(sidebar, /open:a.png/);
  assert.match(content, /6 字 · 3 楼 · 20 Token/);
  assert.doesNotMatch(content, /153 字|231 Token|A <b>/);
  assert.match(detailStats(card), /全部分支合计 · 153 字 · 4 楼 · 231 Token/);
});

test("reader directory uses original floor indices, with bounded pages and escaped content", async () => {
  let html;
  const api = {
    context: () => ({
      chat: Array.from({ length: 52 }, (_, i) => ({
        mes: "<think>草稿</think>文字 & " + i,
      })),
    }),
    sheet: (_, body) => (html = body),
  };
  await readAction(api, "toc");
  assert.match(html, /read:jump:51/);
  assert.doesNotMatch(html, /草稿|read:jump:11"/);
  await readAction(api, "toc:40");
  assert.match(html, /read:jump:0"/);
  assert.match(html, /文字 &amp; 11/);
});
