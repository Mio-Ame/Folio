// The same file_name may exist in several character folders. Group chat IDs
// belong to a separate namespace and are not the same as group IDs.
function chatKey(avatar, file) {
  if (typeof avatar !== "string" || !avatar || !file) return null;
  return JSON.stringify([avatar, String(file)]);
}

function groupKey(id) {
  return id ? JSON.stringify([null, String(id)]) : null;
}

function cardTarget(avatar, ctx) {
  const current = ctx?.characters?.[ctx.characterId];
  if (current?.avatar === avatar && !ctx.groupId) {
    return chatKey(avatar, ctx.chatId || current.chat);
  }
  // Lazy loading can run before the selection changes.
  const card = ctx?.characters?.find?.((item) => item?.avatar === avatar);
  return chatKey(avatar, card?.chat);
}

export function readSucceeded(kind, data) {
  if (!data || typeof data !== "object" || data.error) return false;
  if (kind === "card") {
    return typeof data.name === "string" || typeof data.avatar === "string";
  }
  // ST creates a missing character chat directory and responds with {}.
  return (
    Array.isArray(data) || (kind === "chat" && Object.keys(data).length === 0)
  );
}

export function emptyOrGreeting(chat) {
  if (!Array.isArray(chat)) return false;
  const first = chat[0];
  const hasHeader =
    first &&
    typeof first === "object" &&
    !("mes" in first) &&
    ("chat_metadata" in first ||
      "user_name" in first ||
      "character_name" in first);
  const offset = hasHeader ? 1 : 0;
  if (chat.length === offset) return true;
  const only = chat[offset];
  return chat.length === offset + 1 && !only?.is_user;
}

export function createChatGuard() {
  // Only retain pending reads and failures. Never retain message bodies.
  const chats = new Map();
  const cards = new Map();
  let serial = 0;

  function begin(kind, body, context) {
    const avatar = body?.avatar_url;
    const card = kind === "card";
    const key = card
      ? avatar
      : kind === "group"
        ? groupKey(body?.id)
        : chatKey(avatar, body?.file_name);
    if (!key) return () => {};
    const reads = card ? cards : chats;
    const previous = reads.get(key);
    const record = {
      serial: ++serial,
      target: card ? cardTarget(avatar, context) : key,
      failed: previous?.failed ?? false,
    };
    reads.set(key, record);

    return (success) => {
      // A late response cannot undo a more recent read of this file.
      if (reads.get(key) !== record) return;
      if (!success) {
        record.failed = true;
        return;
      }
      reads.delete(key);
      // A card refresh alone never proves a failed chat was recovered.
      if (kind !== "chat") return;
      const pendingCard = cards.get(avatar);
      if (
        pendingCard &&
        pendingCard.serial < record.serial &&
        (!pendingCard.target || pendingCard.target === key)
      ) {
        cards.delete(avatar);
      }
    };
  }

  function blocked(kind, body) {
    if (!emptyOrGreeting(body?.chat)) return false;
    if (kind === "group") return Boolean(chats.get(groupKey(body.id))?.failed);
    const key = chatKey(body.avatar_url, body.file_name);
    if (!key) return false;
    const card = cards.get(body.avatar_url);
    // If the shallow character has no filename yet, the avatar is the
    // narrowest identity available until a successful read resolves it.
    return Boolean(
      chats.get(key)?.failed ||
      (card?.failed && (!card.target || card.target === key)),
    );
  }

  return { begin, blocked, tracking: () => Boolean(chats.size || cards.size) };
}
