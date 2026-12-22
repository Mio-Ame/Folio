import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  purifyText,
  isCountableMessage,
  countWords,
  extractQuote,
} from "../src/core/content-purifier.js";
import { createEventBus } from "../src/core/event-bus.js";
import { createDiagnostics } from "../src/core/diagnostics.js";
import { createTracker, dateKey } from "../src/core/tracker.js";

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

test("native escape hatch appears only once at bottom of profile", () => {
  const shellSrc = fs.readFileSync("src/views/shell.js", "utf8");
  const ctrlSrc = fs.readFileSync("src/views/controller.js", "utf8");
  const drawerSrc = fs.readFileSync("src/views/workbench/drawer.js", "utf8");
  assert.match(shellSrc, /切回原生酒馆/);
  assert.doesNotMatch(shellSrc, /临时收起到原生酒馆|打开酒馆原生高级面板/);
  assert.doesNotMatch(ctrlSrc, /临时收起到原生酒馆|打开酒馆原生高级面板/);
  assert.doesNotMatch(drawerSrc, /临时收起到原生酒馆|打开酒馆原生高级面板/);
});
