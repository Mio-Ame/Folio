import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { setTimeout as wait } from "node:timers/promises";
import { createBridge } from "../src/core/st-bridge.js";
import { createCounter, plainText } from "../src/core/words.js";

const names = [
  "CHARACTER_EDITED",
  "CHAT_CHANGED",
  "MESSAGE_EDITED",
  "MESSAGE_SWIPED",
  "MESSAGE_DELETED",
  "CHAT_RENAMED",
  "CHARACTER_PAGE_LOADED",
];

function setup(t, extra = {}) {
  const store = new Map();
  const db = {
    all: async () => [...store.values()],
    put: async (table, row) => {
      assert.equal(table, "wordCache");
      store.set(row.key, structuredClone(row));
    },
  };
  const ctx = {
    eventSource: new EventEmitter(),
    eventTypes: Object.fromEntries(names.map((key) => [key, key])),
    getRequestHeaders: () => ({ "X-CSRF-Token": "test" }),
    tags: [{ id: "x", name: "旅行" }],
    tagMap: { "a #.png": ["x"] },
    characterId: "0",
    chat: [{ mes: "你好", is_user: true }, { mes: "<think>无关</think>“Hi!”" }],
    characters: [
      {
        name: "同名",
        avatar: "a #.png",
        fav: "false",
        chat: "第一卷",
        data: {
          tags: ["夏日", "旅行"],
          creator: "作者",
          description: "<style>body{}</style>简介",
        },
      },
      {
        name: "同名",
        avatar: "b.png",
        chat: "旧档",
        data: { extensions: { fav: true } },
      },
    ],
  };
  const options = { context: () => ({ ...ctx }), db, ...extra };
  const bridge = createBridge(options);
  t.after(() => bridge.destroy());
  return { bridge, ctx, store, options };
}

test("live metadata, read-only tags and avatar identity survive reordered duplicate names", async (t) => {
  const { bridge, ctx, store } = setup(t);
  await bridge.start();
  const [first, second] = bridge.books();
  assert.deepEqual(first, {
    id: "a #.png",
    name: "同名",
    file: "第一卷",
    author: "作者",
    desc: "简介",
    tags: ["夏日", "旅行"],
    cover: "/characters/a%20%23.png",
    fav: false,
    floors: 2,
    words: 3,
    time: 0,
    quote: "“Hi!”",
    files: ["第一卷"],
  });
  assert.equal(second.fav, true);
  assert.equal(second.words, null);
  assert.doesNotMatch(JSON.stringify([...store.values()]), /无关|你好/);
  ctx.characters.reverse();
  ctx.characterId = 1;
  ctx.characters[1].data.description = "新简介";
  ctx.chat[1].mes = "三二一。新的回答！";
  ctx.eventSource.emit("MESSAGE_EDITED", 1);
  assert.equal(bridge.books()[1].desc, "新简介");
  assert.equal(bridge.books()[1].words, 9);
  assert.equal(bridge.books()[1].quote, "新的回答！");
  ctx.chat.pop();
  ctx.eventSource.emit("MESSAGE_DELETED", 1);
  assert.equal(bridge.books()[1].floors, 1);
  ctx.groupId = "group";
  ctx.chat[0].mes = "群聊内容";
  ctx.eventSource.emit("CHAT_CHANGED");
  assert.equal(bridge.books()[1].quote, "你好");
  bridge.destroy();
  assert.deepEqual(ctx.eventSource.eventNames(), []);
});

test("word counts use original messages once, excluding header, thoughts and rendered widgets", () => {
  const count = createCounter();
  const chat = Object.freeze([
    { chat_metadata: {} },
    { mes: "系统", is_system: true },
    { mes: "风吹过 weather in 2026。<details>状态</details>" },
    {
      mes: "<think>温度</think>“起风了。”<style>foo</style>",
      swipes: ["未选"],
    },
  ]);
  assert.deepEqual(count(chat, {}), {
    words: 9,
    floors: 3,
    time: 0,
    quote: "“起风了。”",
  });
  assert.equal(plainText("正文<think>半截思考"), "正文");
  assert.equal(plainText('<iframe src="x">隐藏</iframe>hello'), "hello");
});

test("offscreen favorite writes both ST flags once and reverts on failed merge", async (t) => {
  const { bridge, ctx } = setup(t);
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, { body, headers }) => {
    assert.equal(headers.get("X-CSRF-Token"), "test");
    calls.push([url, JSON.parse(body)]);
    return new Response("OK", { status: calls.length === 1 ? 200 : 400 });
  });
  const save = bridge.favorite("b.png", false);
  assert.equal(bridge.books()[1].fav, false);
  await assert.rejects(bridge.favorite("b.png", true), /保存/);
  await save;
  assert.deepEqual(calls, [
    [
      "/api/characters/merge-attributes",
      { avatar: "b.png", fav: false, data: { extensions: { fav: false } } },
    ],
  ]);
  assert.equal(ctx.characters[1].fav, false);
  assert.equal(ctx.characters[1].data.extensions.fav, false);
  await assert.rejects(bridge.favorite("b.png", true), /失败/);
  assert.equal(bridge.books()[1].fav, false);
});

test("active native editor owns persistence, pending form cannot save to a different card", async (t) => {
  const clickFavorite = t.mock.fn(() => true);
  const { bridge, ctx } = setup(t, { clickFavorite });
  const fetch = t.mock.method(globalThis, "fetch", () =>
    assert.fail("duplicate save"),
  );
  await bridge.start();
  ctx.selectCharacterById = async (index) => {
    ctx.characterId = index;
  };
  const save = bridge.favorite("a #.png", true);
  const open = bridge.open("b.png");
  assert.equal(ctx.characterId, "0");
  assert.equal(bridge.books()[0].fav, true);
  ctx.characters[0].fav = true;
  ctx.eventSource.emit("CHARACTER_EDITED", {
    detail: { character: ctx.characters[0] },
  });
  await Promise.all([save, open]);
  assert.equal(clickFavorite.mock.callCount(), 1);
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal(ctx.characterId, 1);
  bridge.nativeFavorite(false);
  assert.equal(bridge.books()[1].fav, false);
  ctx.characters[1].fav = false;
  ctx.eventSource.emit("CHARACTER_EDITED");
  assert.equal(bridge.books()[1].fav, false);
});

test("open verifies file and current avatar before delegating to ST with extensionless names", async (t) => {
  const { bridge, ctx } = setup(t);
  const opened = [];
  t.mock.method(globalThis, "fetch", async (url, { body }) => {
    assert.equal(url, "/api/characters/chats");
    assert.deepEqual(JSON.parse(body), { avatar_url: "b.png", simple: true });
    return Response.json([{ file_name: "新档.jsonl" }, { file_id: "旧档" }]);
  });
  assert.deepEqual(await bridge.files("b.png"), ["旧档", "新档"]);
  assert.deepEqual(bridge.books()[1].files, ["旧档", "新档"]);
  ctx.openCharacterChat = async (file) => {
    opened.push(file);
    ctx.characters[1].chat = file;
  };
  ctx.selectCharacterById = async () => {};
  await assert.rejects(bridge.open("b.png", "删除的档"), /找不到/);
  await assert.rejects(bridge.open("b.png", "新档"), /未完成/);
  assert.deepEqual(opened, []);
  ctx.selectCharacterById = async (index) => {
    ctx.characterId = index;
  };
  await bridge.open("b.png", "新档");
  await bridge.open("b.png", "新档");
  assert.deepEqual(opened, ["新档"]);
  ctx.isGenerating = () => true;
  await assert.rejects(bridge.open("a #.png"), /生成/);
});

test("idle indexing sums each volume once and reuses warm cache", async (t) => {
  const { bridge, ctx, options } = setup(t);
  ctx.characters[0].date_last_chat = 1000;
  ctx.characters[1].date_last_chat = 2000;
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, { body, headers }) => {
    const request = JSON.parse(body);
    assert.equal(headers.get("X-Folio-Read-Only"), "1");
    calls.push(request.avatar_url);
    if (url === "/api/characters/chats") {
      if (request.avatar_url === "a #.png")
        return Response.json([{ file_name: "第一卷.jsonl" }]);
      return Response.json([
        { file_name: "旧档.jsonl" },
        { file_name: "远行.jsonl" },
      ]);
    }
    assert.equal(url, "/api/chats/get");
    if (request.file_name === "远行") return Response.json([{ mes: "行舟" }]);
    assert.equal(request.file_name, "旧档");
    return Response.json([{ user_name: "Me" }, { mes: "远方来信" }]);
  });
  await bridge.start();
  assert.deepEqual(calls, []);
  await wait(750);
  assert.deepEqual(calls, ["b.png", "b.png", "a #.png", "b.png"]);
  assert.equal(bridge.books()[1].words, 6);
  assert.deepEqual(bridge.books()[1].files, ["旧档", "远行"]);
  bridge.destroy();
  const warm = createBridge(options);
  t.after(() => warm.destroy());
  await warm.start();
  assert.equal(warm.books()[1].words, 6);
  await wait(180);
  assert.equal(calls.length, 4);
  ctx.characterId = "1";
  ctx.chat = [{ mes: "改写" }];
  ctx.eventSource.emit("MESSAGE_EDITED");
  assert.equal(warm.books()[1].words, 4);
  ctx.characters[1].chat = "远行";
  ctx.chat = [{ mes: "行舟" }];
  ctx.eventSource.emit("CHAT_CHANGED");
  assert.equal(warm.books()[1].words, 2);
  await wait(430);
  assert.equal(warm.books()[1].words, 6);
});
