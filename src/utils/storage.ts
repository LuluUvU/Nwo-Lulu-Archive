import { HIDDEN_SKILLS, NWO_DB } from '../data/nwoDb';
import type { ViewId } from '../types/nwo';

const memStore: Record<string, string> = {};

export const safeStore = {
  get(key: string, fallback: string): string {
    try {
      const value = window.localStorage.getItem(key);
      return value !== null ? value : fallback;
    } catch {
      return key in memStore ? memStore[key] : fallback;
    }
  },
  set(key: string, value: string): void {
    memStore[key] = value;
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Fallback to in-memory store in sandboxed environments
    }
  },
};

export function copyToClipboard(text: string, onSuccess: () => void, onFallbackFail?: () => void): void {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(onSuccess)
      .catch(() => fallbackCopy(text, onSuccess, onFallbackFail));
  } else {
    fallbackCopy(text, onSuccess, onFallbackFail);
  }
}

function fallbackCopy(text: string, onSuccess: () => void, onFail?: () => void): void {
  const area = document.createElement('textarea');
  area.value = text;
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  try {
    document.execCommand('copy');
    onSuccess();
  } catch {
    onFail?.();
  }
  area.remove();
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function matchesSearch(term: string, fields: (string | undefined)[]): boolean {
  const q = term.trim().toLowerCase();
  if (!q) return true;
  return fields.some((f) => (f ?? '').toLowerCase().includes(q));
}

export function computeGlobalSearchCounts(term: string): { total: number; perView: Record<ViewId, number> } {
  const q = term.trim().toLowerCase();
  const empty: Record<ViewId, number> = {
    dashboard: 0,
    atlas: 0,
    chronicle: 0,
    characters: 0,
    bestiary: 0,
    guilds: 0,
    arsenal: 0,
    systems: 0,
    wiki: 0,
    profile: 0,
  };
  if (!q) return { total: 0, perView: empty };

  const atlas =
    NWO_DB.zones.filter((z) => matchesSearch(q, [z.id, z.title, z.badge, z.dna, z.phy, z.spots, z.src])).length +
    NWO_DB.gates.filter((g) => matchesSearch(q, [g.id, g.name, g.risk, g.mode, g.desc, g.rule, g.src])).length;

  const chronicle =
    NWO_DB.eras.filter((e) => matchesSearch(q, [e.id, e.label, e.maxFloor, e.guildState, e.desc])).length +
    NWO_DB.quests.filter((x) => matchesSearch(q, [x.title, x.req, x.reward, x.desc, x.src])).length +
    NWO_DB.rankingE1.filter((r) => matchesSearch(q, r)).length;

  const characters = NWO_DB.characters.filter((c) =>
    matchesSearch(q, [c.id, c.name, c.age, c.rank, c.look, c.skills, c.xh, c.src, ...c.quotes]),
  ).length;

  const bestiary =
    NWO_DB.npcs.filter((n) => matchesSearch(q, [n.name, n.tag, n.role, n.gate, n.look, n.skills, ...n.quotes])).length +
    NWO_DB.mobs.filter((m) => matchesSearch(q, [m.name, m.drop, m.desc, m.src])).length +
    NWO_DB.pets.filter((p) => matchesSearch(q, [p.name, p.tag, p.owner, p.desc])).length;

  const guilds = NWO_DB.guilds.filter((g) =>
    matchesSearch(q, [g.name, g.tag, g.turf, g.rel, g.desc, g.src]),
  ).length;

  const arsenal =
    NWO_DB.classes.filter((c) => matchesSearch(q, [c.name, c.loop, c.buff, c.nerf, c.evo, c.syn, c.src])).length +
    NWO_DB.subJobs.filter((s) => matchesSearch(q, [s.name, s.loop, s.bonus])).length +
    HIDDEN_SKILLS.filter((h) => matchesSearch(q, [h.name, h.tag, h.skills, h.trigger, h.balance])).length +
    NWO_DB.items.filter((it) => matchesSearch(q, [it.name, it.tier, it.desc, it.src])).length;

  const systems = NWO_DB.econRows.filter((row) => matchesSearch(q, row)).length;

  const wiki = NWO_DB.tips.filter((t) => matchesSearch(q, [t.title, t.badge, t.body, t.cat])).length;

  const perView: Record<ViewId, number> = {
    dashboard: 0,
    atlas,
    chronicle,
    characters,
    bestiary,
    guilds,
    arsenal,
    systems,
    wiki,
    profile: 0,
  };

  const total = Object.values(perView).reduce((acc, n) => acc + n, 0);
  return { total, perView };
}
