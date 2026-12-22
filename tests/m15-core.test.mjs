import test from "node:test";
import assert from "node:assert/strict";
import {
  purifyText,
  isCountableMessage,
  countWords,
  extractQuote,
} from "../src/core/content-purifier.js";
import { createEventBus } from "../src/core/event-bus.js";
import { createDiagnostics } from "../src/core/diagnostics.js";
import { createTracker, dateKey } from "../src/core/tracker.js";
import { openQuickControl } from "../src/views/quick-controls.js";

test("content-purifier strips think, status blocks, code fences, and leading markdown", () => {
  const raw = "<think>推理</think>### 第一章\n---\n【状态栏开始】HP:99【状态栏结束】\n微风拂面。";
  const cleaned = purifyText(raw, { stripMarkdown: true, stripStatusBlocks: true, stripThink: true });
  assert.doesNotMatch(cleaned, /推理|###|---|HP:99/);
  assert.match(cleaned, /微风拂面/);
  assert.equal(countWords("微风 hi 1"), 4);
  assert.equal(isCountableMessage({ mes: "a", is_system: true }), false);
  const q = extractQuote("### 标题\n---\n雨水落在青石板上，溅起冷光。\n“嗯。”", 120);
  assert.doesNotMatch(q, /标题|---/);
  assert.match(q, /雨水落在青石板上/);
});

test("event-bus, diagnostics, and tracker work cleanly without DOM", () => {
  const bus = createEventBus();
  let got = 0;
  bus.on("x", (v) => (got = v));
  bus.emit("x", 7);
  assert.equal(got, 7);

  const diag = createDiagnostics({ version: "0.1.5-dev.1" });
  diag.recordAction("open", "PrivateName.png");
  assert.doesNotMatch(diag.build("dev"), /PrivateName/);
  assert.match(diag.build("short"), /0\.1\.5-dev\.1/);

  const tracker = createTracker({});
  const now = new Date(2026, 11, 22, 18, 0, 0).getTime();
  tracker.tick("a.png", now - 90_000);
  tracker.tick("a.png", now - 30_000);
  tracker.recordWords(300, now);
  const s = tracker.summary(now, 0);
  assert.equal(s.todayMinutes, 1);
  assert.equal(s.streakDays, 1);
  assert.equal(s.monthWords, 300);
  assert.equal(s.last7Days.at(-1).date, dateKey(now));
  tracker.destroy();
});

test("quick-controls renders in-Folio sheet with explicit native fallback", () => {
  let title, html;
  const api = {
    context: () => ({ mainApi: "openai", onlineStatus: "connected", name1: "旅人" }),
    sheet: (t, h) => {
      title = t;
      html = h;
    },
  };
  openQuickControl(api, "api");
  assert.equal(title, "API 连接状态");
  assert.match(html, /native-fallback:api/);
  assert.match(html, /打开酒馆原生高级面板/);
});
