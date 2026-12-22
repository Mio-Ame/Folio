// Pure mixed-file classifier, 0-Token conflict/beauty scanner, and backup merge.
export function classifyImport(fileName, content) {
  const name = String(fileName || "").toLowerCase();
  if (name.endsWith(".folio-theme") || name.endsWith(".folio-theme.json")) {
    return { kind: "folio-theme", label: "Folio 主题包" };
  }
  if (name.endsWith(".folio-backup.json")) {
    return { kind: "folio-backup", label: "Folio 备份文件" };
  }
  if (name.endsWith(".png") || name.endsWith(".webp")) {
    return { kind: "character-card", label: "角色卡图片" };
  }
  if (typeof content === "object" && content !== null) {
    if (content.format === "folio-theme" || content.slots) {
      return { kind: "folio-theme", label: "Folio 主题包" };
    }
    if (content.format === "folio-backup" && content.tables) {
      return { kind: "folio-backup", label: "Folio 备份文件" };
    }
    if (content.entries && typeof content.entries === "object") {
      return { kind: "worldbook", label: "世界书 JSON" };
    }
    if (Array.isArray(content.prompts) || content.chat_completion_source) {
      return { kind: "preset", label: "预设 JSON" };
    }
    if (content.spec === "chara_card_v2" || content.spec === "chara_card_v3" || content.data?.name || content.name) {
      return { kind: "character-card", label: "角色卡 JSON" };
    }
  }
  if (name.endsWith(".json")) return { kind: "unknown-json", label: "JSON 文件" };
  return { kind: "unknown", label: "未识别文件" };
}

// 0-Token static check for style/conflict hazards inside imported cards/themes/presets.
export function auditBeautyConflicts(rawText = "") {
  const issues = [];
  const text = String(rawText ?? "");
  if (!text) return issues;

  if (/(?:^|[\s{;])(?:\*|html|body|button|input|select|textarea)\s*\{[^}]*!important/i.test(text)) {
    issues.push({
      level: "warn",
      code: "global_important",
      message: "检测到全局裸标签 !important 样式，可能覆盖阅读器界面。",
    });
  }
  if (/#chat\s*>\s*\.mes\b/i.test(text)) {
    issues.push({
      level: "warn",
      code: "strict_child_mes",
      message: "检测到 #chat > .mes 严格子选择器，在虚拟滚动环境下可能失效。",
    });
  }
  const openStyle = (text.match(/<style\b/gi) || []).length;
  const closeStyle = (text.match(/<\/style>/gi) || []).length;
  if (openStyle !== closeStyle) {
    issues.push({
      level: "error",
      code: "unclosed_style",
      message: "检测到未闭合的 <style> 标签，可能影响后续楼层排版。",
    });
  }
  const b64Matches = text.match(/data:image\/[a-z+]+;base64,[a-z0-9+/=]{50000,}/gi) || [];
  if (b64Matches.length) {
    issues.push({
      level: "warn",
      code: "large_base64",
      message: `检测到 ${b64Matches.length} 处大体积内联图片，建议改为外链或本地缓存以降低移动端内存压力。`,
    });
  }
  return issues;
}

// Field-level updatedAt + deleted tombstone merge for backup sync.
export function mergeRecordsWithTombstones(localList = [], remoteList = [], keyPath = "id") {
  const map = new Map();
  for (const item of localList || []) {
    if (item && item[keyPath] != null) map.set(item[keyPath], item);
  }
  for (const remote of remoteList || []) {
    if (!remote || remote[keyPath] == null) continue;
    const key = remote[keyPath];
    const local = map.get(key);
    if (!local) {
      map.set(key, remote);
      continue;
    }
    const rTime = Number(remote.updatedAt) || 0;
    const lTime = Number(local.updatedAt) || 0;
    if (rTime > lTime) {
      map.set(key, remote);
    } else if (rTime === lTime && remote.deleted && !local.deleted) {
      map.set(key, remote);
    }
  }
  return [...map.values()];
}

export function buildBackupPayload({ settings = {}, tables = {} }) {
  return {
    format: "folio-backup",
    version: 2,
    exportedAt: Date.now(),
    settings: {
      themeId: settings.themeId,
      material: settings.material,
      accent: settings.accent,
      shelf: settings.shelf,
      modules: settings.modules,
      pins: settings.pins,
      dockMeta: settings.dockMeta,
      slots: settings.slots,
    },
    tables,
  };
}
