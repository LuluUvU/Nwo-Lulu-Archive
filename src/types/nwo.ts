export type ThemeId = 'crystal' | 'dark' | 'maple';

export type SourceLabel = 'CANON' | 'EXPANDED' | 'ORIGINAL';

export type ViewId =
  | 'dashboard'
  | 'atlas'
  | 'chronicle'
  | 'characters'
  | 'bestiary'
  | 'guilds'
  | 'arsenal'
  | 'systems'
  | 'wiki'
  | 'profile';

export type ModalCollection =
  | 'zones'
  | 'gates'
  | 'characters'
  | 'guilds'
  | 'npcs'
  | 'mobs'
  | 'pets'
  | 'classes'
  | 'subJobs'
  | 'hiddenSkills';

export interface EraItem {
  id: string;
  label: string;
  scope: 's1' | 's2' | 'ln';
  maxFloor: string;
  guildState: string;
  desc: string;
}

export interface ZoneItem {
  id: string;
  cat: 'low' | 'mid' | 'high' | 'special';
  src: SourceLabel;
  title: string;
  badge: string;
  control: string;
  sec: string;
  phy: string;
  dna: string;
  spots: string;
}

export interface GateItem {
  id: string;
  cat: string;
  src: SourceLabel;
  name: string;
  risk: string;
  mode: string;
  desc: string;
  rule: string;
}

export interface GuildItem {
  id: string;
  src: SourceLabel;
  name: string;
  tag: string;
  turf: string;
  rel: string;
  members: string[];
  desc: string;
}

export interface ClassItem {
  id: string;
  g: 'tank' | 'melee' | 'ranged' | 'support';
  src: SourceLabel;
  name: string;
  loop: string;
  buff: string;
  nerf: string;
  evo: string;
  syn: string;
}

export interface SubJobItem {
  id: string;
  g: 'craft' | 'art' | 'gather' | 'utility';
  name: string;
  loop: string;
  bonus: string;
}

export interface HiddenSkillItem {
  id: string;
  name: string;
  tag: string;
  skills: string;
  trigger: string;
  balance: string;
}

export interface PetItem {
  id: string;
  name: string;
  tag: string;
  owner: string;
  desc: string;
}

export interface CharacterItem {
  id: string;
  g: string;
  src: SourceLabel;
  age: string;
  name: string;
  guildId: string;
  classId: string;
  petId: string;
  zoneId: string;
  rank: string;
  look: string;
  stats: Record<string, number>;
  skills: string;
  xh: string;
  quotes: string[];
}

export interface NpcItem {
  id: string;
  cat: 'sys' | 't9' | 'street';
  src: SourceLabel;
  name: string;
  tag: string;
  role: string;
  gate: string;
  look: string;
  skills: string;
  quotes: string[];
}

export interface MobItem {
  id: string;
  cat: 'unique-boss' | 'event-boss' | 'field';
  src: SourceLabel;
  name: string;
  zoneId: string;
  drop: string;
  desc: string;
}

export interface GearItem {
  id: string;
  src: SourceLabel;
  name: string;
  tier: string;
  desc: string;
}

export interface QuestItem {
  src: SourceLabel;
  title: string;
  req: string;
  reward: string;
  desc: string;
}

export interface TipItem {
  cat: 'build' | 'survive' | 'life' | 'rp';
  title: string;
  badge: string;
  body: string;
}

export interface BuilderState {
  mode: string;
  gate: string;
  name: string;
  age: string;
  pronoun: string;
  look: string;
  life: string;
  main: string;
  sub: string;
  stats: string;
  pub: string;
  sec: string;
  spawn: string;
  diff: string;
  nsfw: string;
}

export interface VaultEntry {
  id: number;
  title: string;
  cat: string;
  date: string;
  content: string;
}

export interface ModalTarget {
  col: ModalCollection;
  ids: string[];
  idx: number;
}
