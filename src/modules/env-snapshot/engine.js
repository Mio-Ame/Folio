// Five-in-one environment snapshot engine with monotonic seqLock to prevent races.
export function createSnapshotEngine({ db, context, settings, save, bus } = {}) {
  let seq = 0;
  let restoreSnapshot = null;

  function captureLive({ name = "新快照", personaOverride = "" } = {}) {
    const ctx = context?.() || {};
    let presetName = "";
    let globalWorldbooks = [];
    if (typeof document !== "undefined") {
      const presetSel = [...document.querySelectorAll("select[data-preset-manager-for]")].find(
        (el) => el.dataset.presetManagerFor === ctx.mainApi,
      );
      presetName = presetSel?.selectedOptions?.[0]?.textContent?.trim() || "";
      globalWorldbooks = [...(document.querySelector("#world_info")?.selectedOptions || [])].map(
        (opt) => opt.textContent?.trim() || opt.value,
      );
    }
    const card = ctx.characters?.[ctx.characterId];
    const charWorld = card?.data?.extensions?.world || "";
    const now = Date.now();
    return {
      id: `snap_${now.toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      name: String(name || "未命名快照").slice(0, 50),
      presetName,
      presetEntryOverrides: {},
      globalWorldbooks,
      charWorldbooks: charWorld ? [charWorld] : [],
      personaBaseId: ctx.name1 || settings?.persona?.baseId || "",
      personaSnippetIds: [...(settings?.persona?.enabledIds || [])],
      personaOverride: String(personaOverride || ""),
      apiProfileId: settings?.api?.activeProfileId || "",
      keyId: settings?.api?.activeKeyId || "",
      updatedAt: now,
    };
  }

  async function list() {
    if (!db) return [];
    const rows = (await db.all("snapshots")) || [];
    return rows.filter((r) => r && !r.deleted).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  }

  async function upsert(snapshot) {
    if (!snapshot?.id) throw new Error("快照缺少 ID");
    const next = { ...snapshot, updatedAt: Date.now() };
    await db?.put("snapshots", next);
    bus?.emit("snapshot:changed", { id: next.id });
    return next;
  }

  async function remove(id) {
    await db?.delete("snapshots", id);
    if (settings?.activeSnapshotId === id) {
      delete settings.activeSnapshotId;
      save?.();
    }
    bus?.emit("snapshot:changed", { id, removed: true });
  }

  async function applySnapshot(snapshot, { isCardBind = false } = {}) {
    if (!snapshot) return { applied: false, reason: "missing" };
    const ticket = ++seq;
    if (isCardBind && !restoreSnapshot) {
      restoreSnapshot = captureLive({ name: "__auto_restore__" });
    }
    // Apply preset selection in host DOM if available.
    const ctx = context?.() || {};
    if (ticket !== seq) return { applied: false, reason: "stale" };

    if (typeof document !== "undefined" && snapshot.presetName) {
      const sel = [...document.querySelectorAll("select[data-preset-manager-for]")].find(
        (el) => el.dataset.presetManagerFor === ctx.mainApi,
      );
      if (sel) {
        const opt = [...sel.options].find(
          (o) => o.textContent?.trim() === snapshot.presetName || o.value === snapshot.presetName,
        );
        if (opt && sel.value !== opt.value) {
          sel.value = opt.value;
          sel.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }
    }

    if (ticket !== seq) return { applied: false, reason: "stale" };

    // Apply persona block configuration.
    if (settings) {
      settings.persona = {
        ...(settings.persona || {}),
        baseId: snapshot.personaBaseId || settings.persona?.baseId || "",
        enabledIds: [...(snapshot.personaSnippetIds || [])],
      };
      if (snapshot.apiProfileId) {
        settings.api = {
          ...(settings.api || {}),
          activeProfileId: snapshot.apiProfileId,
          activeKeyId: snapshot.keyId || "",
        };
      }
      settings.activeSnapshotId = snapshot.id;
      save?.();
    }

    bus?.emit("snapshot:applied", {
      id: snapshot.id,
      name: snapshot.name,
      isCardBind,
      personaOverride: snapshot.personaOverride || "",
    });
    return { applied: true, id: snapshot.id, ticket };
  }

  async function applyCardBinding(charId) {
    if (!db || !charId) return false;
    const meta = await db.get("charMeta", charId);
    const snapId = meta?.boundSnapshotId;
    if (!snapId) {
      if (restoreSnapshot) {
        const back = restoreSnapshot;
        restoreSnapshot = null;
        await applySnapshot(back, { isCardBind: false });
        return true;
      }
      return false;
    }
    const snap = await db.get("snapshots", snapId);
    if (!snap) return false;
    const res = await applySnapshot(snap, { isCardBind: true });
    return res.applied;
  }

  async function restoreGlobal() {
    if (!restoreSnapshot) return false;
    const back = restoreSnapshot;
    restoreSnapshot = null;
    await applySnapshot(back, { isCardBind: false });
    return true;
  }

  function releaseCache() {
    // Snapshot engine holds only tiny metadata.
  }

  return {
    captureLive,
    list,
    upsert,
    remove,
    applySnapshot,
    applyCardBinding,
    restoreGlobal,
    releaseCache,
    getRestorePending: () => Boolean(restoreSnapshot),
    getSeq: () => seq,
  };
}
