// Lazy module registry. Disabled modules perform zero import(), zero DOM work,
// and zero persistent subscriptions. Disabling tears down loaded instances.
export const MODULE_CATALOG = [
  {
    id: "env-snapshot",
    name: "五合一环境快照",
    desc: "一键打包并切换预设、世界书、人设积木与 API/Key 配置，支持单卡自动绑定。",
    defaultEnabled: true,
    loader: () => import("../modules/env-snapshot/index.js"),
  },
  {
    id: "plot-director",
    name: "剧情管家",
    desc: "独立导演侧聊与阶段剧情线节点卡片，以轻量临时指令引导主对话，不污染主楼层。",
    defaultEnabled: true,
    loader: () => import("../modules/plot-director/index.js"),
  },
  {
    id: "excerpt-studio",
    name: "书摘 / 打码与小说导出",
    desc: "多套海报分享模板、敏感词脱敏打码、纯净阅读及 TXT/Markdown/EPUB 导出。",
    defaultEnabled: true,
    loader: () => import("../modules/excerpt-studio/index.js"),
  },
  {
    id: "wo-advanced",
    name: "世界书深度工坊",
    desc: "双栏缝合对比、换卡差异迁移（独占原位覆盖保护）及流式去重改绑。",
    defaultEnabled: true,
    loader: () => import("../modules/wo-advanced/index.js"),
  },
  {
    id: "multi-pane",
    name: "多线分屏剧场",
    desc: "宽屏左右双栏分屏聊天，窄屏顶部多标签秒切，支持极速并发与兼容队列。",
    defaultEnabled: false,
    loader: () => import("../modules/multi-pane/index.js"),
  },
];

export function createModuleRegistry({
  settings = {},
  save = () => {},
  bus = null,
  catalog = MODULE_CATALOG,
} = {}) {
  const defs = new Map(catalog.map((d) => [d.id, d]));
  const instances = new Map();
  const inflight = new Map();
  const tokens = new Map();
  const flags = (settings.modules ??= {});

  for (const def of catalog) {
    if (typeof flags[def.id] !== "boolean") {
      flags[def.id] = Boolean(def.defaultEnabled);
    }
  }

  function isEnabled(id) {
    const def = defs.get(id);
    if (!def) return false;
    return flags[id] === undefined ? Boolean(def.defaultEnabled) : Boolean(flags[id]);
  }

  function isLoaded(id) {
    return instances.has(id);
  }

  function list() {
    return catalog.map((def) => ({
      id: def.id,
      name: def.name,
      desc: def.desc,
      defaultEnabled: Boolean(def.defaultEnabled),
      enabled: isEnabled(def.id),
      loaded: isLoaded(def.id),
    }));
  }

  function unload(id, reason = "unload") {
    inflight.delete(id);
    tokens.delete(id);
    const inst = instances.get(id);
    if (!inst) return false;
    instances.delete(id);
    try {
      inst.releaseCache?.();
      inst.destroy?.();
    } catch {
      // Keep teardown resilient so other modules still unload.
    }
    bus?.emit("module:unloaded", { id, reason });
    return true;
  }

  function releaseAllCaches() {
    let released = 0;
    for (const [id, inst] of instances) {
      try {
        if (typeof inst.releaseCache === "function") {
          inst.releaseCache();
          released++;
          bus?.emit("module:cache-released", { id });
        }
      } catch {
        // Ignore individual release failures.
      }
    }
    return released;
  }

  function setEnabled(id, enabled) {
    if (!defs.has(id)) return false;
    const next = Boolean(enabled);
    flags[id] = next;
    if (!next) unload(id, "disabled");
    try {
      save();
    } catch {
      // Caller surfaces save errors if needed.
    }
    bus?.emit("module:toggled", { id, enabled: next });
    return next;
  }

  async function load(id, deps) {
    const def = defs.get(id);
    if (!def || !isEnabled(id)) return null;
    if (instances.has(id)) return instances.get(id);
    if (inflight.has(id)) return inflight.get(id);

    const token = {};
    tokens.set(id, token);
    const job = Promise.resolve()
      .then(() => def.loader())
      .then((mod) => {
        if (tokens.get(id) !== token || !isEnabled(id)) return null;
        const factory = mod?.createModule || mod?.default;
        const inst = typeof factory === "function" ? factory(deps) : mod;
        instances.set(id, inst);
        bus?.emit("module:loaded", { id });
        return inst;
      })
      .finally(() => {
        if (tokens.get(id) === token) {
          tokens.delete(id);
          inflight.delete(id);
        }
      });

    inflight.set(id, job);
    return job;
  }

  function get(id) {
    return instances.get(id) || null;
  }

  function destroyAll() {
    for (const id of [...instances.keys()]) unload(id, "destroy");
    inflight.clear();
    tokens.clear();
  }

  return {
    list,
    isEnabled,
    isLoaded,
    setEnabled,
    load,
    get,
    unload,
    releaseAllCaches,
    destroyAll,
  };
}
