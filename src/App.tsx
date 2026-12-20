import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookMarked,
  Compass,
  FileEdit,
  Gamepad2,
  Home,
  Landmark,
  Menu,
  Moon,
  Search,
  Shield,
  Sparkles,
  Sun,
  Swords,
  Clock,
  Users,
  X,
} from 'lucide-react';
import { HIDDEN_SKILLS, NWO_DB } from './data/nwoDb';
import type { ModalCollection, ModalTarget, ThemeId, ViewId } from './types/nwo';
import { computeGlobalSearchCounts, safeStore } from './utils/storage';
import { DetailModal } from './components/DetailModal';
import { WorldAtlasView } from './components/WorldAtlasView';
import { SystemsView } from './components/SystemsView';
import { ProfileVaultView } from './components/ProfileVaultView';
import {
  ArsenalView,
  BestiaryView,
  CharactersView,
  ChronicleView,
  DashboardView,
  GuildsView,
  WikiView,
} from './components/DataViews';

const THEMES: { id: ThemeId; label: string }[] = [
  { id: 'crystal', label: 'Crystal UI' },
  { id: 'dark', label: 'Tokyo Dark VR' },
  { id: 'maple', label: 'Maple Sanctuary' },
];

interface NavGroup {
  group: string;
  items: { id: ViewId; label: string; icon: React.ComponentType<{ className?: string }> }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    group: 'Cổng Chính',
    items: [
      { id: 'dashboard', label: 'Dashboard & Trạng Thái', icon: Home },
      { id: 'atlas', label: 'World Atlas & 8 Cổng Ẩn', icon: Compass },
      { id: 'chronicle', label: 'Timeline, Nhiệm Vụ & Hạng', icon: Clock },
    ],
  },
  {
    group: 'Cơ Sở Dữ Liệu',
    items: [
      { id: 'characters', label: 'Character & Player DB', icon: Users },
      { id: 'bestiary', label: 'NPC, Boss & Thú Cưng', icon: Shield },
      { id: 'guilds', label: 'Guilds & Thế Lực', icon: Landmark },
      { id: 'arsenal', label: '36 Nghề, Skill & Trang Bị', icon: Swords },
    ],
  },
  {
    group: 'Hệ Thống & Tương Tác',
    items: [
      { id: 'systems', label: 'Kinh Tế, /prism & Chiến Đấu', icon: Gamepad2 },
      { id: 'wiki', label: 'Bách Khoa, Mẹo & Schema', icon: BookMarked },
      { id: 'profile', label: 'Tạo Hồ Sơ & Kho Đọc', icon: FileEdit },
    ],
  },
];

function getAllIdsForCollection(col: ModalCollection): string[] {
  if (col === 'hiddenSkills') return HIDDEN_SKILLS.map((h) => h.id);
  const map: Record<Exclude<ModalCollection, 'hiddenSkills'>, { id: string }[]> = {
    zones: NWO_DB.zones,
    gates: NWO_DB.gates,
    characters: NWO_DB.characters,
    guilds: NWO_DB.guilds,
    npcs: NWO_DB.npcs,
    mobs: NWO_DB.mobs,
    pets: NWO_DB.pets,
    classes: NWO_DB.classes,
    subJobs: NWO_DB.subJobs,
  };
  return map[col].map((item) => item.id);
}

export default function App() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    const saved = safeStore.get('nwo_theme', 'crystal') as ThemeId;
    return THEMES.some((t) => t.id === saved) ? saved : 'crystal';
  });

  const [activeView, setActiveView] = useState<ViewId>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const [eraId, setEraId] = useState<string>(() => safeStore.get('nwo_era', 'G0-A'));
  const [modalTarget, setModalTarget] = useState<ModalTarget | null>(null);
  const [modalHistory, setModalHistory] = useState<ModalTarget[]>([]);

  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    safeStore.set('nwo_theme', theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(''), 2300);
  }, []);

  const activeEra = useMemo(
    () => NWO_DB.eras.find((e) => e.id === eraId) ?? NWO_DB.eras[0],
    [eraId],
  );

  const handleSelectEra = useCallback(
    (id: string) => {
      setEraId(id);
      safeStore.set('nwo_era', id);
      showToast(`Đã đồng bộ thế giới sang mốc ${id}`);
    },
    [showToast],
  );

  const handleCycleTheme = () => {
    const idx = THEMES.findIndex((t) => t.id === theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    setTheme(next.id);
    showToast(`Giao diện: ${next.label}`);
  };

  const handleNavigate = useCallback((vid: ViewId) => {
    setActiveView(vid);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openDetail = useCallback(
    (col: ModalCollection, id: string, visibleIds?: string[]) => {
      const ids = visibleIds && visibleIds.length > 0 ? visibleIds : getAllIdsForCollection(col);
      const idx = Math.max(0, ids.indexOf(id));
      setModalHistory([]);
      setModalTarget({ col, ids, idx });
    },
    [],
  );

  const jumpDetail = useCallback((col: ModalCollection, id: string) => {
    const ids = getAllIdsForCollection(col);
    const idx = Math.max(0, ids.indexOf(id));
    setModalTarget((prev) => {
      if (prev) setModalHistory((h) => [...h, prev]);
      return { col, ids, idx };
    });
  }, []);

  const stepModal = useCallback((delta: number) => {
    setModalTarget((prev) => {
      if (!prev || prev.ids.length === 0) return prev;
      return {
        ...prev,
        idx: (prev.idx + delta + prev.ids.length) % prev.ids.length,
      };
    });
  }, []);

  const goBackModal = useCallback(() => {
    setModalHistory((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setModalTarget(last);
      return prev.slice(0, -1);
    });
  }, []);

  const closeModal = useCallback(() => {
    setModalTarget(null);
    setModalHistory([]);
  }, []);

  const searchCounts = useMemo(() => computeGlobalSearchCounts(searchTerm), [searchTerm]);
  const currentThemeObj = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'maple' ? Sparkles : Sun;

  return (
    <div className="min-h-screen flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/55 backdrop-blur-[2px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 lg:z-30 h-screen w-[260px] shrink-0 flex flex-col border-r transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        style={{
          backgroundColor: 'var(--bg-elev)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <div
          className="px-4 py-3.5 border-b flex items-center justify-between gap-2.5"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-9 h-9 rounded-xl shrink-0 grid place-items-center text-white font-display font-bold text-base border border-white/40"
              style={{
                background: 'linear-gradient(135deg, #0ea5e9, #4f46e5, #e11d48)',
                boxShadow: 'var(--glow)',
              }}
            >
              N
            </div>
            <div className="min-w-0">
              <div className="text-sm font-extrabold tracking-wide leading-tight truncate">
                NWO Portal
              </div>
              <div
                className="text-[11px] font-medium truncate"
                style={{ color: 'var(--text-muted)' }}
              >
                Modular RPG Database
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Đóng menu"
            className="lg:hidden p-1.5 rounded-lg cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4" aria-label="Điều hướng chính">
          {NAV_GROUPS.map((grp) => (
            <div key={grp.group}>
              <div
                className="px-2.5 pb-1.5 text-[11px] font-bold tracking-wide"
                style={{ color: 'var(--text-muted)' }}
              >
                {grp.group}
              </div>
              <div className="space-y-0.5">
                {grp.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeView === item.id;
                  const matchCount = searchCounts.perView[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavigate(item.id)}
                      className="w-full px-2.5 py-2 rounded-lg text-[13px] font-semibold flex items-center justify-between gap-2 text-left transition-colors cursor-pointer"
                      style={{
                        backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                        color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                        border: `1px solid ${isActive ? 'var(--border)' : 'transparent'}`,
                      }}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {searchTerm.trim() !== '' && matchCount > 0 && (
                        <span
                          className="font-mono-data text-[10.5px] font-bold px-1.5 py-0.5 rounded-md text-white shrink-0"
                          style={{ backgroundColor: 'var(--maple)' }}
                        >
                          {matchCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div
          className="px-4 py-3 border-t text-[11px] leading-snug"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'var(--bg-soft)',
            color: 'var(--text-muted)',
          }}
        >
          <div className="font-bold" style={{ color: 'var(--text)' }}>
            NWO_DB · Spoiler-Safe
          </div>
          <div>Khóa tuổi &lt;18 SFW · Tách Song Tệ ¥/G</div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header
          className="sticky top-0 z-20 border-b px-4 sm:px-6 py-2.5 flex items-center gap-3"
          style={{
            backgroundColor: 'var(--bg-elev)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Mở menu điều hướng"
            className="lg:hidden px-2.5 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            style={{
              backgroundColor: 'var(--bg-soft)',
              border: '1px solid var(--border-strong)',
              color: 'var(--text)',
            }}
          >
            <Menu className="w-4 h-4" /> Menu
          </button>

          <div className="relative flex-1 max-w-md min-w-0">
            <Search
              className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm nhân vật, nghề, boss, vật phẩm, tầng, phe..."
              aria-label="Tìm kiếm toàn cơ sở dữ liệu"
              className="w-full rounded-lg pl-9 pr-16 py-2 text-xs outline-none transition-shadow focus:ring-2"
              style={{
                backgroundColor: 'var(--bg-solid)',
                color: 'var(--text)',
                border: '1px solid var(--border-strong)',
              }}
            />
            {searchTerm.trim() !== '' && (
              <span
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-mono-data font-semibold"
                style={{ color: 'var(--accent)' }}
              >
                {searchCounts.total} mục
              </span>
            )}
          </div>

          <div className="ml-auto flex items-center gap-3 shrink-0">
            <span
              className="hidden sm:inline-block font-mono-data text-xs font-semibold whitespace-nowrap"
              style={{ color: 'var(--text-muted)' }}
            >
              {activeEra.id} · {activeEra.maxFloor}
            </span>
            <button
              type="button"
              onClick={handleCycleTheme}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              style={{
                backgroundColor: 'var(--bg-soft)',
                color: 'var(--text)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <ThemeIcon className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span>{currentThemeObj.label}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 sm:px-6 pt-5 pb-16">
          {activeView === 'dashboard' && (
            <DashboardView
              activeEra={activeEra}
              onSelectEra={handleSelectEra}
              onNavigate={handleNavigate}
            />
          )}
          {activeView === 'atlas' && (
            <WorldAtlasView
              searchTerm={searchTerm}
              onOpenDetail={openDetail}
              onClearSearch={() => setSearchTerm('')}
            />
          )}
          {activeView === 'chronicle' && (
            <ChronicleView
              activeEraId={activeEra.id}
              onSelectEra={handleSelectEra}
              searchTerm={searchTerm}
              onClearSearch={() => setSearchTerm('')}
            />
          )}
          {activeView === 'characters' && (
            <CharactersView
              searchTerm={searchTerm}
              onOpenDetail={openDetail}
              onClearSearch={() => setSearchTerm('')}
            />
          )}
          {activeView === 'bestiary' && (
            <BestiaryView
              searchTerm={searchTerm}
              onOpenDetail={openDetail}
              onClearSearch={() => setSearchTerm('')}
            />
          )}
          {activeView === 'guilds' && (
            <GuildsView
              searchTerm={searchTerm}
              onOpenDetail={openDetail}
              onClearSearch={() => setSearchTerm('')}
            />
          )}
          {activeView === 'arsenal' && (
            <ArsenalView
              searchTerm={searchTerm}
              onOpenDetail={openDetail}
              onClearSearch={() => setSearchTerm('')}
            />
          )}
          {activeView === 'systems' && (
            <SystemsView
              searchTerm={searchTerm}
              onClearSearch={() => setSearchTerm('')}
            />
          )}
          {activeView === 'wiki' && (
            <WikiView
              searchTerm={searchTerm}
              onClearSearch={() => setSearchTerm('')}
            />
          )}
          {activeView === 'profile' && <ProfileVaultView onToast={showToast} />}
        </main>

        <footer
          className="px-5 py-4 text-center text-xs border-t"
          style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          NewWorld Online &amp; Tokyo Modular RPG Portal · Spoiler-Safe &amp; Browser-Local Storage
        </footer>
      </div>

      {/* Cross-Linked Entity Detail Modal */}
      <DetailModal
        target={modalTarget}
        canGoBack={modalHistory.length > 0}
        onGoBack={goBackModal}
        onClose={closeModal}
        onStep={stepModal}
        onJump={jumpDetail}
      />

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] px-4 py-2 rounded-lg text-xs font-semibold bg-slate-900 text-white shadow-lg transition-all duration-200 pointer-events-none ${
          toastMsg ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        {toastMsg}
      </div>
    </div>
  );
}
