// Plot Director store: keeps independent side-chat & editable arc nodes in FolioDB.plotArcs.
export const ARC_TEMPLATES = {
  tragedy: {
    label: "悲剧",
    nodes: [
      { title: "起 · 温情埋线", detail: "先建立日常羁绊与彼此依赖的小细节，放慢节奏。", done: false },
      { title: "转 · 立场裂缝", detail: "引入不可调和的目标差异或旧事真相，克制拉扯。", done: false },
      { title: "虐 · 错过与代价", detail: "推动情绪到达低点，留白胜过直白嘶吼。", done: false },
      { title: "收 · 余韵落幕", detail: "完成情绪回收，保持人物弧光与命运感。", done: false },
    ],
  },
  suspense: {
    label: "悬疑",
    nodes: [
      { title: "起 · 异常细节", detail: "抛出一处违和的时间/证物线索，不急着解释。", done: false },
      { title: "转 · 误导与试探", detail: "让对手或配角给出半真半假的证词，提高压迫感。", done: false },
      { title: "破 · 关键对质", detail: "将先前埋下的伏笔串联，推进正面交锋。", done: false },
      { title: "收 · 揭示与悬念", detail: "解开本案核心谜团，可留一丝后续余波。", done: false },
    ],
  },
  romance: {
    label: "升温",
    nodes: [
      { title: "起 · 微妙破冰", detail: "通过具体共同任务拉近距离，增加视线与动作描写。", done: false },
      { title: "转 · 心意试探", detail: "安排半开玩笑的越界瞬间，观察对方的克制与动摇。", done: false },
      { title: "升 · 坦诚相待", detail: "卸下防御吐露真实想法，完成关系阶段跃迁。", done: false },
      { title: "收 · 日常余甜", detail: "回到自然松弛的相处，避免过度煽情。", done: false },
    ],
  },
};

export function createPlotStore({ db, bus } = {}) {
  function keyFor(charId, file) {
    return `${charId || "global"}::${file || "default"}`;
  }

  async function load(charId, file) {
    const id = keyFor(charId, file);
    const existing = await db?.get("plotArcs", id).catch(() => null);
    if (existing) return existing;
    return {
      id,
      charId: charId || "global",
      file: file || "default",
      style: "custom",
      sideMessages: [],
      nodes: [],
      activeNodeId: "",
      updatedAt: Date.now(),
    };
  }

  async function saveArc(arc) {
    const next = { ...arc, updatedAt: Date.now() };
    await db?.put("plotArcs", next);
    bus?.emit("plot:updated", next);
    return next;
  }

  function applyTemplate(arc, templateKey) {
    const tpl = ARC_TEMPLATES[templateKey];
    if (!tpl) return arc;
    const base = Date.now().toString(36);
    const nodes = tpl.nodes.map((n, i) => ({
      id: `node_${base}_${i}`,
      title: n.title,
      detail: n.detail,
      done: false,
      style: templateKey,
    }));
    return {
      ...arc,
      style: templateKey,
      nodes,
      activeNodeId: nodes[0]?.id || "",
    };
  }

  function activeNode(arc) {
    if (!arc?.activeNodeId) return null;
    return arc.nodes?.find((n) => n.id === arc.activeNodeId && !n.done) || null;
  }

  return { load, saveArc, applyTemplate, activeNode };
}
