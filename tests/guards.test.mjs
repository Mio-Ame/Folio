import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { gzipSync } from "node:zlib";
import {
  createChatGuard,
  emptyOrGreeting,
  readSucceeded,
} from "../src/core/chat-guard.js";
import {
  createKeyboardGuard,
  mobileInput,
} from "../src/core/mobile-keyboard-guard.js";
import { installGuards } from "../src/adapters/guards.js";

const file = { avatar_url: "A.png", file_name: "Chat 1" };
const header = {
  chat_metadata: {},
  character_name: "unused",
  user_name: "unused",
};
const greeting = { mes: "Hi", is_user: false };
const user = { mes: "Hello", is_user: true };
const save = { ...file, chat: [header, greeting] };
const post = (body) => ({ method: "POST", body: JSON.stringify(body) });

test("ST empty files and new character folders are valid. Error envelopes are not.", () => {
  assert.ok(readSucceeded("chat", []));
  assert.ok(readSucceeded("chat", {}));
  assert.ok(readSucceeded("group", [header, greeting]));
  assert.ok(readSucceeded("card", { name: "A", avatar: "A.png" }));
  for (const data of [null, "error", { error: true }]) {
    assert.equal(readSucceeded("chat", data), false);
  }
  assert.equal(readSucceeded("card", {}), false);
  assert.equal(readSucceeded("group", {}), false);
});

test("suspicious saves are empty or greeting-only with or without an ST header", () => {
  for (const chat of [[], [header], [header, greeting], [greeting]]) {
    assert.ok(emptyOrGreeting(chat));
  }
  for (const chat of [
    null,
    [user],
    [header, user],
    [header, greeting, greeting],
    [greeting, user],
  ]) {
    assert.equal(emptyOrGreeting(chat), false);
  }
});

test("latest request wins over late responses and a retry only unlocks after success", () => {
  const guard = createChatGuard();
  const first = guard.begin("chat", file);
  const second = guard.begin("chat", file);
  second(false);
  first(true);
  assert.ok(guard.blocked("chat", save));
  const third = guard.begin("chat", file);
  const fourth = guard.begin("chat", file);
  assert.ok(guard.blocked("chat", save));
  fourth(true);
  third(false);
  assert.equal(guard.blocked("chat", save), false);
  assert.equal(guard.tracking(), false);
});

function harness(t) {
  const events = new EventEmitter();
  const ctx = {
    characterId: 0,
    chatId: file.file_name,
    characters: [{ avatar: file.avatar_url, chat: file.file_name }],
    eventSource: events,
    eventTypes: { CHAT_CHANGED: "change", CHAT_LOADED: "load" },
  };
  const notices = [];
  const calls = [];
  const document = {
    addEventListener(event, listener, options) {
      assert.equal(options.capture, true);
      events.on(event, listener);
    },
    removeEventListener(event, listener, capture) {
      assert.equal(capture, true);
      events.off(event, listener);
    },
  };
  const win = {
    location: new URL("https://st.test/"),
    document,
    navigator: { maxTouchPoints: 1 },
    innerWidth: 390,
    performance: { now: () => 10 },
    answer: () => Response.json([]),
    async fetch(...args) {
      calls.push(args);
      return win.answer();
    },
  };
  const original = win.fetch;
  const oldWindow = globalThis.window;
  globalThis.window = win;
  const stop = installGuards({
    context: () => ctx,
    notify: (msg) => notices.push(msg),
  });
  t.after(() => {
    stop();
    if (oldWindow === undefined) delete globalThis.window;
    else globalThis.window = oldWindow;
  });
  return { win, events, calls, notices, stop, original };
}

test("failed chat read blocks only its empty saves and preserves native requests", async (t) => {
  const { win, notices, calls } = harness(t);
  win.answer = () => new Response("broken", { status: 500 });
  assert.equal((await win.fetch("/api/chats/get", post(file))).status, 500);
  const blocked = await win.fetch("/api/chats/save", post(save));
  assert.equal(blocked.status, 409);
  assert.equal((await blocked.json()).error, "fl_chat_guard");
  assert.match(notices[0], /刷新/);
  assert.equal(calls.length, 1);
  win.answer = () => Response.json([]);
  for (const body of [
    { ...save, chat: [header, greeting, user] },
    { ...save, file_name: "Branch" },
    { ...save, avatar_url: "B.png" },
  ])
    assert.ok((await win.fetch("/api/chats/save", post(body))).ok);
  assert.ok(
    (
      await win.fetch(
        "/api/chats/group/save",
        post({ id: file.file_name, chat: [] }),
      )
    ).ok,
  );
  assert.ok(
    (await win.fetch("https://other.test/api/chats/save", post(save))).ok,
  );
  assert.ok((await win.fetch("/api/chats/save-as", post(save))).ok);
  assert.ok(
    (await win.fetch("/api/chats/save", { ...post(save), method: "PUT" })).ok,
  );
  const background = { headers: { "X-Folio-Read-Only": "1" } };
  await win.fetch("/api/chats/get", { ...post(file), ...background });
  assert.equal(
    (await win.fetch("/api/chats/save", { ...post(save), ...background }))
      .status,
    409,
  );
  const result = await win.fetch("/api/chats/get", post(file));
  assert.deepEqual(await result.json(), []);
  assert.ok((await win.fetch("/api/chats/save", post(save))).ok);
});

test("Request decoding cannot reorder overlapping opens or let a stale success win", async (t) => {
  const { win } = harness(t);
  let resolveFirst;
  const slow = new Promise((resolve) => {
    resolveFirst = resolve;
  });
  let count = 0;
  win.answer = () =>
    count++ === 0 ? slow : Response.json({ error: "second" });
  const first = win.fetch(
    new Request("https://st.test/api/chats/get", post(file)),
  );
  const second = win.fetch("/api/chats/get", post(file));
  assert.deepEqual(await (await second).json(), { error: "second" });
  resolveFirst(Response.json([]));
  await first;
  assert.equal((await win.fetch("/api/chats/save", post(save))).status, 409);
});

test("network and JSON failures lock gzip saves, including Request input", async (t) => {
  const { win, calls } = harness(t);
  win.answer = () => {
    throw new Error("offline");
  };
  await assert.rejects(win.fetch("/api/chats/get", post(file)), /offline/);
  const payload = {
    method: "POST",
    headers: new Headers({ "Content-Encoding": "gzip" }),
    body: gzipSync(JSON.stringify(save)),
  };
  assert.equal((await win.fetch("/api/chats/save", payload)).status, 409);
  const request = new Request("https://st.test/api/chats/save", payload);
  assert.equal((await win.fetch(request)).status, 409);
  assert.equal(request.bodyUsed, false);
  assert.equal(calls.length, 1);
  win.answer = () => new Response("invalid");
  const read = await win.fetch("/api/chats/get", post(file));
  assert.equal(await read.text(), "invalid");
  assert.equal((await win.fetch("/api/chats/save", post(save))).status, 409);
});

test("card and group failures are scoped. Card success cannot unlock a failed chat.", async (t) => {
  const { win } = harness(t);
  const card = post({ avatar_url: file.avatar_url });
  const group = post({ id: "G", chat: [header, greeting] });
  win.answer = () => Response.json({ error: "failed" });
  await win.fetch("/api/characters/get", card);
  await win.fetch("/api/chats/group/get", post({ id: "G" }));
  assert.equal((await win.fetch("/api/chats/save", post(save))).status, 409);
  assert.ok(
    (await win.fetch("/api/chats/save", post({ ...save, file_name: "Other" })))
      .ok,
  );
  assert.equal((await win.fetch("/api/chats/group/save", group)).status, 409);
  await win.fetch("/api/chats/get", post(file));
  win.answer = () => Response.json({ name: "A" });
  await win.fetch("/api/characters/get", card);
  assert.equal((await win.fetch("/api/chats/save", post(save))).status, 409);
  win.answer = () => Response.json([]);
  await win.fetch("/api/chats/get", post(file));
  assert.ok((await win.fetch("/api/chats/save", post(save))).ok);
  assert.equal((await win.fetch("/api/chats/group/save", group)).status, 409);
  await win.fetch("/api/chats/group/get", post({ id: "G" }));
  assert.ok((await win.fetch("/api/chats/group/save", group)).ok);
});

test("keyboard windows are narrow and expire automatically", () => {
  assert.ok(mobileInput({ mobile: true }));
  assert.equal(mobileInput({ narrow: false, touch: true }), false);
  assert.equal(mobileInput({ narrow: true, touch: false }), false);
  const guard = createKeyboardGuard();
  assert.equal(guard.suppress(0), false);
  guard.arm("open", 5);
  assert.ok(guard.suppress(305));
  assert.equal(guard.suppress(605), false);
  guard.arm("send", 605);
  assert.ok(guard.suppress(605));
  guard.allowInput();
  assert.equal(guard.suppress(605), false);
});

test("trusted touch bypasses focus suppression immediately. Desktop and other fields are untouched.", (t) => {
  const { win, events, stop, original } = harness(t);
  let blurred = 0;
  const target = {
    id: "send_textarea",
    blur() {
      blurred++;
    },
  };
  const focus = () => events.emit("focus", { target });
  events.emit("load");
  events.emit("click", { type: "click", target, isTrusted: false });
  focus();
  assert.equal(blurred, 1);
  events.emit("touchstart", { target, isTrusted: true });
  focus();
  assert.equal(blurred, 1);
  events.emit("click", {
    type: "click",
    target: { closest: (selector) => selector.includes("#option_regenerate") },
  });
  focus();
  assert.equal(blurred, 2);
  events.emit("focus", { target: { ...target, id: "anything" } });
  win.innerWidth = 1300;
  focus();
  assert.equal(blurred, 2);
  stop();
  assert.equal(win.fetch, original);
  assert.deepEqual(events.eventNames(), []);
});

test("cleanup leaves a later fetch wrapper functional and Folio dormant", async (t) => {
  const { win, stop } = harness(t);
  const wrapped = win.fetch;
  const later = (...args) => wrapped(...args);
  win.fetch = later;
  win.answer = () => Response.json({ error: "failed" });
  await win.fetch("/api/chats/get", post(file));
  stop();
  assert.equal(win.fetch, later);
  assert.ok((await win.fetch("/api/chats/save", post(save))).ok);
});

test("gzip protection on WebViews without DecompressionStream", async (t) => {
  const { win } = harness(t);
  win.answer = () => Response.json({ error: "failed" });
  await win.fetch("/api/chats/get", post(file));
  const original = globalThis.DecompressionStream;
  try {
    globalThis.DecompressionStream = undefined;
    assert.equal(
      (
        await win.fetch("/api/chats/save", {
          method: "POST",
          headers: { "Content-Encoding": "gzip" },
          body: gzipSync(JSON.stringify(save)),
        })
      ).status,
      409,
    );
  } finally {
    globalThis.DecompressionStream = original;
  }
});
