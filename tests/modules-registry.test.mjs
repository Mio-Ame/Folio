import test from "node:test";
import assert from "node:assert/strict";
import { createEventBus } from "../src/core/event-bus.js";
import { createModuleRegistry } from "../src/core/module-registry.js";
import { createDiagnostics } from "../src/core/diagnostics.js";
import { createTracker, dateKey } from "../src/core/tracker.js";

test("event-bus isolates failing listeners and tracks counts", () => {
  const bus = createEventBus();
  const seen = [];
  const errs = [];
  bus.setErrorHandler((ev, err) => errs.push([ev, err.message]));
  const off = bus.on("ping", () => seen.push("a"));
  bus.on("ping", () => {
    throw new Error("boom");
  });
  bus.once("ping", (v) => seen.push("once:" + v));
  assert.equal(bus.emit("ping", 42), 2);
  assert.deepEqual(seen, ["a", "once:42"]);
  assert.deepEqual(errs, [["ping", "boom"]]);
  off();
  assert.equal(bus.listenerCount("ping"), 1);
  bus.clear();
  assert.equal(bus.listenerCount(), 0);
});

test("module-registry does zero preload when disabled and tears down on disable", async () => {
  let loadedCount = 0;
  let destroyed = 0;
  let released = 0;
  const settings = { modules: { opt: false } };
  const registry = createModuleRegistry({
    settings,
    catalog: [
      {
        id: "opt",
        name: "Optional",
        desc: "",
        defaultEnabled: false,
        loader: async () => {
          loadedCount++;
          return {
            createModule: () => ({
              destroy: () => destroyed++,
              releaseCache: () => released++,
            }),
          };
        },
      },
    ],
  });

  // Disabled -> zero import()
  assert.equal(await registry.load("opt"), null);
  assert.equal(loadedCount, 0);
  assert.equal(registry.isLoaded("opt"), false);

  // Enable -> loads once even under concurrent calls
  registry.setEnabled("opt", true);
  const [a, b] = await Promise.all([registry.load("opt"), registry.load("opt")]);
  assert.equal(a, b);
  assert.equal(loadedCount, 1);
  assert.equal(registry.isLoaded("opt"), true);

  // Disable -> tears down and drops reference
  registry.setEnabled("opt", false);
  assert.equal(destroyed, 1);
  assert.equal(released, 1);
  assert.equal(registry.isLoaded("opt"), false);
});

test("diagnostics redacts private names and supports short and dev outputs", () => {
  const diag = createDiagnostics({
    version: "0.2.0-dev.1",
    getEnv: () => ({ host: "TauriTavern", viewport: "390x844", mobileViewport: true }),
    getCounts: () => ({ books: 12 }),
    getFlags: () => ({ enabled: true }),
  });
  diag.recordAction("open-chat", "SecretCharacterName.png");
  diag.recordTrace("perf", "dormant", "40/64");
  diag.recordRun("draw");
  diag.snapshotDom({ rows: 12 }, "live");

  const devJson = diag.build("dev");
  assert.doesNotMatch(devJson, /SecretCharacterName/);
  const parsed = JSON.parse(devJson);
  assert.equal(parsed.counts.books, 12);
  assert.equal(parsed.runs.draw, 1);
  assert.match(parsed.actions[0], /open-chat:h=[0-9a-f]{6}/);

  const short = diag.build("short");
  assert.match(short, /Folio 0\.2\.0-dev\.1/);
  assert.match(short, /TauriTavern/);
});

test("tracker computes todayMinutes, streakDays, monthWords, and 7-day cadence", () => {
  const tracker = createTracker({});
  const now = new Date(2026, 11, 22, 18, 0, 0).getTime();
  tracker.tick("a.png", now - 90_000);
  tracker.tick("a.png", now - 30_000); // +60s
  tracker.recordWords(520, now);
  const s = tracker.summary(now, 0);
  assert.equal(s.todayMinutes, 1);
  assert.equal(s.streakDays, 1);
  assert.equal(s.monthWords, 520);
  assert.equal(s.last7Days.length, 7);
  assert.equal(s.last7Days.at(-1).date, dateKey(now));
  tracker.destroy();
});
