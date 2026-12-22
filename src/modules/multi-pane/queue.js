// Multi-pane generation queue supporting 'parallel' (fast background) and 'compat-queue' (native sequential).
export function createMultiPaneQueue({ bridge, context, onUpdate = () => {} } = {}) {
  let mode = "compat-queue"; // 'parallel' | 'compat-queue'
  const tasks = [];
  let running = false;

  function setMode(next) {
    mode = next === "parallel" ? "parallel" : "compat-queue";
    onUpdate();
  }

  async function enqueue({ charId, file, prompt }) {
    const task = {
      id: `mp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      charId,
      file,
      prompt: String(prompt || "").trim(),
      status: "queued",
      reply: "",
      error: "",
      mode,
    };
    if (!task.prompt) throw new Error("请输入消息内容");
    tasks.push(task);
    onUpdate();

    if (mode === "parallel") {
      return runParallel(task);
    }
    return drainCompatQueue();
  }

  async function runParallel(task) {
    task.status = "running";
    onUpdate();
    try {
      const ctx = context?.() || {};
      if (typeof ctx.generateQuietPrompt === "function") {
        task.reply = String(await ctx.generateQuietPrompt(task.prompt, false, true)).trim();
        task.status = "done";
      } else {
        task.error = "当前酒馆不支持后台并发接口，请切换为兼容队列模式。";
        task.status = "failed";
      }
    } catch (err) {
      task.error = err?.message || "并发请求失败";
      task.status = "failed";
    }
    onUpdate();
    return task;
  }

  async function drainCompatQueue() {
    if (running) return;
    running = true;
    try {
      while (tasks.some((t) => t.status === "queued" && t.mode === "compat-queue")) {
        const task = tasks.find((t) => t.status === "queued" && t.mode === "compat-queue");
        if (!task) break;
        task.status = "running";
        onUpdate();
        try {
          if (bridge?.open && task.charId) {
            await bridge.open(task.charId, task.file);
          }
          const ctx = context?.() || {};
          const input = typeof document !== "undefined" ? document.getElementById("send_textarea") : null;
          const sendBtn = typeof document !== "undefined" ? document.getElementById("send_but") : null;
          if (input && sendBtn) {
            input.value = task.prompt;
            input.dispatchEvent(new Event("input", { bubbles: true }));
            sendBtn.click();
          } else if (typeof ctx.Generate === "function") {
            await ctx.Generate("normal");
          }
          task.status = "done";
        } catch (err) {
          task.error = err?.message || "队列执行失败";
          task.status = "failed";
        }
        onUpdate();
      }
    } finally {
      running = false;
    }
  }

  function list() {
    return tasks.slice(-12);
  }

  function clear() {
    tasks.length = 0;
    onUpdate();
  }

  return {
    getMode: () => mode,
    setMode,
    enqueue,
    list,
    clear,
  };
}
