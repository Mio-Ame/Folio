import { gunzipSync } from "fflate";
import { createChatGuard, readSucceeded } from "../core/chat-guard.js";
import {
  createKeyboardGuard,
  mobileInput,
} from "../core/mobile-keyboard-guard.js";

const routes = new Map([
  ["/api/characters/get", { kind: "card" }],
  ["/api/chats/get", { kind: "chat" }],
  ["/api/chats/group/get", { kind: "group" }],
  ["/api/chats/save", { kind: "chat", save: true }],
  ["/api/chats/group/save", { kind: "group", save: true }],
]);

function matchRoute(input, init, location) {
  if (String(init?.method ?? input?.method).toUpperCase() !== "POST") return;
  try {
    const url = new URL(input?.url ?? input, location.href);
    if (url.origin === location.origin)
      return routes.get(url.pathname.replace(/\/$/, ""));
  } catch {
    // Let the original fetch report invalid URLs.
  }
}

async function readBody(input, init) {
  const body = init?.body;
  if (typeof body === "string") return JSON.parse(body);
  // ST's compressRequest sets Content-Encoding: gzip on a Uint8Array.
  // Never consume the original Request or a caller-owned stream.
  const headers = new Headers(init?.headers ?? input?.headers);
  let stream;
  if (body == null) stream = input.clone().body;
  else if (
    body instanceof Blob ||
    ArrayBuffer.isView(body) ||
    body instanceof ArrayBuffer
  ) {
    stream = new Response(body).body;
  } else return;
  if (headers.get("Content-Encoding")?.toLowerCase() === "gzip") {
    if (typeof DecompressionStream !== "function") {
      const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
      return JSON.parse(new TextDecoder().decode(gunzipSync(bytes)));
    }
    stream = stream.pipeThrough(new DecompressionStream("gzip"));
  }
  return new Response(stream).json();
}

function installChatGuard(win, context, notify) {
  const guard = createChatGuard();
  const original = win.fetch;
  let active = true;
  let opening;

  // A Request clone may take longer to decode than a newer JSON string.
  // Register reads in invocation order without serializing their responses.
  function registerRead(kind, payload) {
    const entry = Promise.all([opening, payload]).then(([, body]) => {
      if (!active || !body) return;
      return guard.begin(kind, body, kind === "card" ? context() : null);
    });
    opening = entry.catch(() => {});
    return opening;
  }

  async function guardedFetch(input, init) {
    const send = () => original.apply(this, arguments);
    if (!active) return send();
    const route = matchRoute(input, init, win.location);
    // Healthy chats incur no extra save parsing or decompression.
    if (!route || (route.save && !guard.tracking())) return send();
    // Folio's shelf word counts inspect unopened chats in the background.
    if (
      !route.save &&
      new Headers(init?.headers ?? input?.headers).get("X-Folio-Read-Only") ===
        "1"
    ) {
      return send();
    }
    const payload = readBody(input, init).catch(() => null);
    const { kind, save } = route;

    if (save) {
      const body = await payload;
      if (!active || !guard.blocked(kind, body)) return send();
      const message =
        "聊天记录读取失败，已阻止空存档覆盖。请刷新页面后重新打开对话。";
      notify(message);
      return new Response(JSON.stringify({ error: "fl_chat_guard", message }), {
        status: 409,
        headers: { "Content-Type": "application/json" },
      });
    }

    const finish = await registerRead(kind, payload);
    if (!active || !finish) return send();
    let success = false;
    try {
      const response = await send();
      if (active && response.ok) {
        try {
          success = readSucceeded(kind, await response.clone().json());
        } catch {
          // A truncated or non-JSON load is unsafe even on HTTP 200.
        }
      }
      return response;
    } finally {
      // Record failure before the host gets a chance to autosave.
      finish(success);
    }
  }

  if (typeof original === "function") win.fetch = guardedFetch;
  return () => {
    active = false;
    // Preserve wrappers installed by other extensions after Folio.
    if (win.fetch === guardedFetch) win.fetch = original;
  };
}

const sendButtons =
  "#send_but, #option_regenerate, #option_continue, #mes_continue, #mes_impersonate";

function installKeyboardGuard(win, ctx) {
  const guard = createKeyboardGuard();
  const doc = win.document;
  const now = () => win.performance.now();
  const isMobile = () =>
    mobileInput({
      mobile:
        typeof ctx?.isMobile === "function" ? ctx.isMobile() : ctx?.isMobile,
      narrow: win.innerWidth < 1024,
      touch:
        win.navigator.maxTouchPoints > 0 ||
        win.matchMedia?.("(pointer: coarse)").matches,
    });

  function onOpen() {
    if (isMobile()) guard.arm("open", now());
  }
  function onAction(event) {
    if (event.target?.id === "send_textarea") {
      // jQuery's synthetic click before automatic focus is not intent.
      if (event.isTrusted) guard.allowInput();
    } else if (
      event.type === "click" &&
      event.target?.closest?.(sendButtons) &&
      isMobile()
    ) {
      guard.arm("send", now());
    }
  }
  function onTab(event) {
    if (event.isTrusted && event.key === "Tab") guard.allowInput();
  }
  function onFocus(event) {
    if (
      event.target?.id === "send_textarea" &&
      guard.suppress(now()) &&
      isMobile()
    ) {
      // Focus itself isn't cancelable. Leave native click and send handlers intact.
      event.target.blur();
    }
  }

  const listeners = [
    ["pointerdown", onAction],
    ["touchstart", onAction],
    ["mousedown", onAction],
    ["click", onAction],
    ["keydown", onTab],
    ["focus", onFocus],
  ];
  for (const [name, callback] of listeners) {
    doc.addEventListener(name, callback, { capture: true, passive: true });
  }
  const bus = ctx?.eventSource;
  const types = ctx?.eventTypes ?? ctx?.event_types;
  const events = new Set(
    [types?.CHAT_CHANGED, types?.CHAT_LOADED].filter(Boolean),
  );
  const off = bus?.removeListener ?? bus?.off;
  if (off) for (const name of events) bus.on?.(name, onOpen);

  return () => {
    for (const [name, callback] of listeners)
      doc.removeEventListener(name, callback, true);
    for (const name of events) off?.call(bus, name, onOpen);
  };
}

export function installGuards({ context, notify }) {
  const stopKeyboard = installKeyboardGuard(window, context());
  const stopChat = installChatGuard(window, context, notify);
  return () => {
    stopChat();
    stopKeyboard();
  };
}
