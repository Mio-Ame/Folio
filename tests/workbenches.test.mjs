import test from "node:test";
import assert from "node:assert/strict";
import { createSnapshotEngine } from "../src/modules/env-snapshot/engine.js";
import { assemblePersona } from "../src/views/workbenches/persona/assembler.js";
import { createWorldbookStore, isDbControlEntry, isMemoryBook } from "../src/views/workbenches/worldbook/store.js";
import { createPresetStore } from "../src/views/workbenches/preset/store.js";
import { createApiPool, maskApiKey } from "../src/views/workbenches/api/pool.js";
import { createPlotStore } from "../src/modules/plot-director/store.js";
import { buildGuidePrompt } from "../src/modules/plot-director/injector.js";

function memDb() {
  const tables = new Map();
  const ensure = (t) => {
    if (!tables.has(t)) tables.set(t, new Map());
    return tables.get(t);
  };
  return {
    get: async (t, k) => ensure(t).get(k),
    all: async (t) => [...ensure(t).values()],
    put: async (t, r) => {
      ensure(t).set(r.id, structuredClone(r));
      return r;
    },
    delete: async (t, k) => ensure(t).delete(k),
  };
}

test("env-snapshot captures, applies, binds to card, and restores global state", async () => {
  const db = memDb();
  const settings = { persona: { baseId: "u1", enabledIds: ["s1"] }, api: { activeProfileId: "a1" } };
  const engine = createSnapshotEngine({
    db,
    settings,
    context: () => ({ mainApi: "openai", name1: "旅人", characters: [] }),
  });
  const snap = await engine.upsert({
    id: "snap_card",
    name: "古风",
    personaBaseId: "古人",
    personaSnippetIds: ["s9"],
    apiProfileId: "a2",
  });
  await db.put("charMeta", { id: "card.png", boundSnapshotId: snap.id });
  assert.equal(await engine.applyCardBinding("card.png"), true);
  assert.equal(settings.activeSnapshotId, "snap_card");
  assert.deepEqual(settings.persona.enabledIds, ["s9"]);
  assert.equal(engine.getRestorePending(), true);
  assert.equal(await engine.restoreGlobal(), true);
  assert.deepEqual(settings.persona.enabledIds, ["s1"]);
});

test("persona assembler merges 3 layers without mutating core base", () => {
  const baseText = "冷静克制的学者";
  const snippets = [
    { id: "s1", label: "微动作", text: "思考时轻推镜框" },
    { id: "s2", label: "饮食", text: "不吃香菜" },
  ];
  const res = assemblePersona({
    baseText,
    snippets,
    enabledIds: ["s1"],
    cardOverride: "本卡中与对方是旧识",
  });
  assert.match(res.fullText, /冷静克制的学者/);
  assert.match(res.fullText, /轻推镜框/);
  assert.doesNotMatch(res.fullText, /香菜/);
  assert.match(res.fullText, /本卡中与对方是旧识/);
  assert.equal(baseText, "冷静克制的学者");
});

test("worldbook store protects DB control items and supports 15-step undo", () => {
  assert.equal(isDbControlEntry({ comment: "[DB] 角色状态表" }), true);
  assert.equal(isDbControlEntry({ comment: "普通设定" }), false);
  assert.equal(isMemoryBook("长期记忆书"), true);

  const store = createWorldbookStore({});
  const entries = {
    "0": { uid: 0, comment: "设定A", constant: false, disable: false },
    "1": { uid: 1, comment: "[MVU] 控制项", constant: true, disable: false },
  };
  const res = store.batchToggleEntries(entries, ["0", "1"], { constant: true, disable: true });
  assert.equal(res.changedCount, 1);
  assert.equal(res.protectedSkipped, 1);
  assert.equal(entries["0"].constant, true);
  assert.equal(entries["1"].disable, false);
  assert.equal(store.applyUndoToEntries(entries), true);
  assert.equal(entries["0"].constant, false);
  assert.equal(entries["0"].disable, false);
});

test("preset store edits offline drafts with undo and never mutates live preset", async () => {
  const db = memDb();
  const store = createPresetStore({ db });
  const draft = await store.createOfflineDraft({
    name: "测试预设",
    prompts: [{ identifier: "main", name: "主提示词", enabled: true, content: "hi" }],
  });
  await store.togglePromptEntry(draft.id, "main");
  assert.equal(store.getDrafts()[0].prompts[0].enabled, false);
  assert.equal(store.undoCount(), 1);
  await store.undo();
  assert.equal(store.getDrafts()[0].prompts[0].enabled, true);
});

test("api pool masks keys and fails over to healthy sibling", async () => {
  assert.equal(maskApiKey("sk-1234567890abcdef"), "sk-1…cdef");
  const db = memDb();
  const settings = {};
  const pool = createApiPool({ db, settings });
  const p1 = await pool.upsert({ name: "Key1", provider: "openai", apiKey: "sk-11111111111", status: "error" });
  const p2 = await pool.upsert({ name: "Key2", provider: "openai", apiKey: "sk-22222222222", status: "ok" });
  const next = pool.failoverNext(p1.id);
  assert.equal(next.id, p2.id);
  assert.equal(settings.api.activeProfileId, p2.id);
});

test("plot-director applies template and generates non-invasive guide prompt", async () => {
  const db = memDb();
  const store = createPlotStore({ db });
  const arc = store.applyTemplate(await store.load("a.png", "ch1"), "suspense");
  assert.equal(arc.nodes.length, 4);
  const prompt = buildGuidePrompt(store.activeNode(arc));
  assert.match(prompt, /异常细节/);
  assert.match(prompt, /禁止输出 OOC/);
});
