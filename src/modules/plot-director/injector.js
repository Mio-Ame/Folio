// Non-invasive temporary prompt injection for Plot Director.
// Strictly never writes OOC lines into main chat[i].mes.
import { purifyText } from "../../core/content-purifier.js";

const PROMPT_KEY = "st_folio_plot_director";

export function buildGuidePrompt(node) {
  if (!node) return "";
  return `[剧情节奏引导 — 仅作幕后参考，勿直白复述]\n当前阶段：${node.title}\n方向要点：${node.detail || "自然推进当前阶段冲突与情感。"}\n请以角色本人视角自然演绎，禁止输出 OOC 或阶段标题。`;
}

export function syncPlotPrompt(ctx, node) {
  const prompt = buildGuidePrompt(node);
  if (typeof ctx?.setExtensionPrompt === "function") {
    ctx.setExtensionPrompt(PROMPT_KEY, prompt, 1, 1, false, 0);
    return Boolean(prompt);
  }
  return false;
}

export function clearPlotPrompt(ctx) {
  if (typeof ctx?.setExtensionPrompt === "function") {
    ctx.setExtensionPrompt(PROMPT_KEY, "", 1, 1, false, 0);
  }
}

export function buildSideChatContext(ctx, sideMessages = [], userAsk = "") {
  const card = ctx?.characters?.[ctx?.characterId];
  const cardDesc = purifyText(card?.data?.description || card?.description || "", {
    stripMarkdown: true,
  }).slice(0, 420);
  const recent = (ctx?.chat || [])
    .slice(-6)
    .map((m) => `${m.is_user ? "我" : card?.name || "角色"}: ${purifyText(m?.mes || "", { stripOoc: true }).slice(0, 140)}`)
    .filter(Boolean)
    .join("\n");
  const history = sideMessages
    .slice(-8)
    .map((m) => `${m.role === "user" ? "导演" : "助手"}: ${m.text}`)
    .join("\n");

  return [
    "你是独立的剧情导演助手，只与用户幕后讨论走向，不代替角色发言。",
    card ? `当前角色：${card.name || "未命名"}\n角色简介：${cardDesc || "无"}` : "",
    recent ? `近期剧情梗概：\n${recent}` : "",
    history ? `此前讨论：\n${history}` : "",
    `用户本轮提问：${userAsk}`,
    "请用简洁中文给出可执行的下一步剧情建议（不超过 220 字）。",
  ]
    .filter(Boolean)
    .join("\n\n");
}
