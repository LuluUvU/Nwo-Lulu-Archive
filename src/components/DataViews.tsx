import React, { useState } from 'react';
import { ArrowRight, Map, Users, FileEdit } from 'lucide-react';
import { HIDDEN_SKILLS, NWO_DB, NWO_SCHEMA_BLUEPRINT } from '../data/nwoDb';
import type { EraItem, ModalCollection, ViewId } from '../types/nwo';
import { matchesSearch } from '../utils/storage';
import { EmptySearchState, SectionHeader, SegmentedTabs, SourceText } from './UiAtoms';

/* ==================== DASHBOARD VIEW ==================== */
export const DashboardView: React.FC<{
  activeEra: EraItem;
  onSelectEra: (eraId: string) => void;
  onNavigate: (view: ViewId) => void;
}> = ({ activeEra, onSelectEra, onNavigate }) => {
  return (
    <section aria-label="Bảng điều khiển và trạng thái thế giới">
      <div
        className="hero-hud-bg text-sky-50 rounded-2xl p-6 mb-5 border relative overflow-hidden"
        style={{ borderColor: 'rgba(148, 210, 255, 0.32)', boxShadow: 'var(--shadow), var(--glow)' }}
      >
        <div
          className="pointer-events-none absolute -right-10 -top-10 w-56 h-56 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(56, 189, 248, 0.24), transparent 70%)' }}
        />
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-sky-200 tracking-wide mb-2">
          <span>Canon + Expanded</span>
          <span aria-hidden="true">·</span>
          <span>Modular NWO_DB</span>
          <span aria-hidden="true">·</span>
          <span>&lt;18 SFW Lock</span>
          <span aria-hidden="true">·</span>
          <span>18+ Adult Routes</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2 max-w-2xl text-balance">
          NewWorld Online &amp; Tokyo Song Giới
        </h1>
        <p className="text-sky-100/90 text-sm max-w-3xl leading-relaxed mb-5">
          Hệ thống quản lý cơ sở dữ liệu liên kết chéo: tra cứu nhân vật, bang hội, 36 chức nghiệp, bản đồ 10 tầng, Boss, kinh tế song tệ <code className="font-mono-data px-1.5 py-0.5 rounded bg-white/10 text-sky-100 text-xs">¥ ↔ G</code>, nhật ký chiến đấu và giả lập lệnh <code className="font-mono-data px-1.5 py-0.5 rounded bg-white/10 text-sky-100 text-xs">/prism</code> không spoil bí mật <code className="font-mono-data px-1.5 py-0.5 rounded bg-white/10 text-sky-100 text-xs">L0</code>.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {[
            { val: activeEra.id, label: 'Mốc Khởi Điểm Đang Xem' },
            { val: activeEra.maxFloor, label: 'Tầng Mở Khóa Hiện Tại' },
            { val: activeEra.guildState, label: 'Trạng Thái Maple Tree' },
            { val: '~65％ Pain', label: 'Ngưỡng Đau Chuẩn (B)' },
            { val: '84 : 1', label: 'Tỷ Lệ Nén Sự Kiện Lớn' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl px-3.5 py-2.5 border backdrop-blur-sm"
              style={{
                backgroundColor: 'rgba(255,255,255,0.08)',
                borderColor: 'rgba(186, 230, 253, 0.2)',
              }}
            >
              <div className="font-mono-data text-[15px] font-bold text-white truncate">
                {stat.val}
              </div>
              <div className="text-[11px] text-sky-200/90 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <h2 className="text-[15.5px] font-bold">Bộ Điều Khiển Mốc Thời Gian (Era Switcher)</h2>
              <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                Đồng bộ toàn cổng
              </span>
            </div>
            <p className="text-[13px] mb-3" style={{ color: 'var(--text-muted)' }}>
              Chọn mốc khởi điểm <code className="font-mono-data text-xs">G0..G10</code> để đồng bộ trạng thái thế giới, các tầng đã mở và dòng sự kiện tại mục Timeline:
            </p>
            <select
              aria-label="Chọn mốc thời gian"
              value={activeEra.id}
              onChange={(e) => onSelectEra(e.target.value)}
              className="w-full rounded-lg px-3 py-2 text-xs font-semibold outline-none"
              style={{
                backgroundColor: 'var(--bg-solid)',
                color: 'var(--text)',
                border: '1px solid var(--border-strong)',
              }}
            >
              {NWO_DB.eras.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.label}
                </option>
              ))}
            </select>
            <p className="text-[13px] mt-3 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--text)' }}>Trạng thái mốc {activeEra.id}:</strong> {activeEra.desc}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('atlas')}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #0284c7, #4f46e5)' }}
            >
              <Map className="w-3.5 h-3.5" /> Mở Bản Đồ Atlas
            </button>
            <button
              type="button"
              onClick={() => onNavigate('characters')}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              style={{ border: '1px solid var(--border-strong)', color: 'var(--text)' }}
            >
              <Users className="w-3.5 h-3.5" /> Xem 20 Core Cast
            </button>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #e11d48, #9333ea)' }}
            >
              <FileEdit className="w-3.5 h-3.5" /> Tạo Hồ Sơ Ngay
            </button>
          </div>
        </div>

        <div className="surface-card rounded-2xl p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-[15.5px] font-bold">Thông Báo Hệ Thống &amp; Pop-Up NWO</h2>
            <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
              System Feed
            </span>
          </div>
          <div className="space-y-2.5 text-[13px]">
            {[
              {
                label: 'Kỹ năng mới [Bậc I]',
                color: 'var(--good)',
                text: 'Tấm Khiên Kiên Định — Mở khi đỡ liên hoàn 10 đòn cận chiến không lùi bước.',
              },
              {
                label: 'Nhiệm vụ ẩn',
                color: 'var(--accent)',
                text: 'Cơ chế DISCOVERED_ONLY chỉ hiển thị dấu vết bạn tự xác minh trực tiếp trong cảnh.',
              },
              {
                label: 'Tín hiệu VR ↔ Tokyo',
                color: 'var(--gold)',
                text: 'Phiên nén 84:1 có thể truyền mỏi thần kinh & phản xạ ra ngoài đời Z1–Z8.',
              },
              {
                label: 'Sát nghiệp PK',
                color: 'var(--danger)',
                text: 'Giết người tên Trắng (+1..2) hoặc NPC trung lập (+3) sẽ khóa thành chính phái!',
              },
            ].map((n) => (
              <div
                key={n.label}
                className="rounded-xl px-3.5 py-2.5 border"
                style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
              >
                <span className="font-bold mr-1.5" style={{ color: n.color }}>
                  {n.label}:
                </span>
                <span style={{ color: 'var(--text-muted)' }}>{n.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SectionHeader title="Lối Tắt Tới Các Module Dữ Liệu" meta="Bấm thẻ bất kỳ để mở nhanh" />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {[
          {
            view: 'characters' as ViewId,
            meta: 'Canon · 23 Hồ Sơ',
            title: 'Character Archive',
            desc: '20 Core Cast + 3 Player mẫu có thanh chỉ số, liên kết Bang hội, Nghề, Thú cưng & Thoại mẫu.',
            cta: 'Mở kho nhân vật',
          },
          {
            view: 'bestiary' as ViewId,
            meta: 'Expanded · 24 Mục',
            title: 'NPC & Bestiary',
            desc: '10 NPC chủ chốt, 8 Boss & Quái tiêu biểu 10 tầng cùng 6 cụm Thú Đồng Hành.',
            cta: 'Mở sổ sinh vật',
          },
          {
            view: 'arsenal' as ViewId,
            meta: '18 Chính + 18 Phụ',
            title: '36 Chức Nghiệp',
            desc: '18 Nghề Chính + 18 Nghề Phụ + 6 Nhánh Ẩn + Bảng Trang Bị 7 Phẩm Chất.',
            cta: 'Xem cây nghề',
          },
          {
            view: 'systems' as ViewId,
            meta: 'Tương tác',
            title: '/prism & Combat',
            desc: 'Diễn đàn NWO, Console 7 lệnh, Máy tính sát thương 5 bậc & Cửa hàng Song Tệ.',
            cta: 'Chạy giả lập',
          },
        ].map((card) => (
          <button
            key={card.view}
            type="button"
            onClick={() => onNavigate(card.view)}
            className="surface-card-interactive rounded-xl p-4 text-left flex flex-col cursor-pointer"
          >
            <div className="text-xs font-semibold mb-1" style={{ color: 'var(--accent)' }}>
              {card.meta}
            </div>
            <h3 className="text-[15px] font-bold mb-1.5">{card.title}</h3>
            <p className="text-[13px] leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
              {card.desc}
            </p>
            <div
              className="mt-auto pt-2.5 border-t flex items-center justify-between text-xs font-semibold"
              style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}
            >
              <span>{card.cta}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

/* ==================== CHRONICLE VIEW ==================== */
export const ChronicleView: React.FC<{
  activeEraId: string;
  onSelectEra: (eraId: string) => void;
  searchTerm: string;
  onClearSearch: () => void;
}> = ({ activeEraId, onSelectEra, searchTerm, onClearSearch }) => {
  const [subTab, setSubTab] = useState<'tl' | 'quests' | 'rank'>('tl');
  const [scopeFilter, setScopeFilter] = useState<'all' | 's1' | 's2' | 'ln'>('all');

  const filteredEras = NWO_DB.eras.filter((e) => {
    const scopeOk = scopeFilter === 'all' || e.scope === scopeFilter;
    const termOk = matchesSearch(searchTerm, [e.id, e.label, e.maxFloor, e.guildState, e.desc]);
    return scopeOk && termOk;
  });

  const filteredQuests = NWO_DB.quests.filter((q) =>
    matchesSearch(searchTerm, [q.title, q.req, q.reward, q.desc, q.src]),
  );

  const filteredRank = NWO_DB.rankingE1.filter((r) => matchesSearch(searchTerm, r));

  return (
    <section aria-label="Timeline, nhiệm vụ và bảng xếp hạng">
      <SectionHeader
        title="Dòng Thời Gian, Nhiệm Vụ & Bảng Xếp Hạng"
        meta="Nhấp vào bất kỳ cổng thời gian nào để đồng bộ toàn cổng"
      />

      <SegmentedTabs
        active={subTab}
        onChange={setSubTab}
        items={[
          { id: 'tl', label: 'Timeline 12 Cổng (G0–G10)' },
          { id: 'quests', label: 'Nhiệm Vụ & Ủy Thác' },
          { id: 'rank', label: 'Thành Tựu & Event 1 Top 10' },
        ]}
      />

      {subTab === 'tl' && (
        <div>
          <SegmentedTabs
            active={scopeFilter}
            onChange={setScopeFilter}
            items={[
              { id: 'all', label: 'Tất cả' },
              { id: 's1', label: 'Season 1 (G0–G4)' },
              { id: 's2', label: 'Season 2 (G5–G7)' },
              { id: 'ln', label: 'LN/WN Endgame (G8–G10)' },
            ]}
          />

          <div className="surface-card rounded-2xl overflow-hidden">
            {filteredEras.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[560px] text-[13px]">
                  <thead>
                    <tr style={{ backgroundColor: 'var(--bg-soft)' }}>
                      <th className="py-2.5 px-3.5 text-xs font-bold border-b" style={{ borderColor: 'var(--border)' }}>Cổng</th>
                      <th className="py-2.5 px-3.5 text-xs font-bold border-b" style={{ borderColor: 'var(--border)' }}>Mốc</th>
                      <th className="py-2.5 px-3.5 text-xs font-bold border-b" style={{ borderColor: 'var(--border)' }}>Phạm Vi</th>
                      <th className="py-2.5 px-3.5 text-xs font-bold border-b" style={{ borderColor: 'var(--border)' }}>
                        Diễn Biến Tham Chiếu (Nhấp để chọn)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEras.map((era) => {
                      const isActive = era.id === activeEraId;
                      return (
                        <tr
                          key={era.id}
                          onClick={() => onSelectEra(era.id)}
                          className="border-b last:border-b-0 cursor-pointer transition-colors"
                          style={{
                            borderColor: 'var(--border)',
                            backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                          }}
                        >
                          <td className="py-2.5 px-3.5 font-mono-data font-bold text-xs" style={{ color: 'var(--accent)' }}>
                            {era.id}
                          </td>
                          <td className="py-2.5 px-3.5 font-semibold whitespace-nowrap">{era.maxFloor}</td>
                          <td className="py-2.5 px-3.5 font-mono-data text-xs uppercase" style={{ color: 'var(--text-muted)' }}>
                            {era.scope}
                          </td>
                          <td className="py-2.5 px-3.5" style={{ color: isActive ? 'var(--text)' : 'var(--text-muted)' }}>
                            {era.desc}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <EmptySearchState
                onReset={() => {
                  setScopeFilter('all');
                  onClearSearch();
                }}
              />
            )}
          </div>
        </div>
      )}

      {subTab === 'quests' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredQuests.length > 0 ? (
            filteredQuests.map((q) => (
              <div key={q.title} className="surface-card rounded-xl p-4 space-y-1.5">
                <div className="text-xs">
                  <SourceText src={q.src} />
                </div>
                <h3 className="text-[15px] font-bold">{q.title}</h3>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  <strong style={{ color: 'var(--text)' }}>Điều kiện:</strong> {q.req} ·{' '}
                  <strong style={{ color: 'var(--text)' }}>Thưởng:</strong> {q.reward}
                </p>
                <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {q.desc}
                </p>
              </div>
            ))
          ) : (
            <EmptySearchState onReset={onClearSearch} />
          )}
        </div>
      )}

      {subTab === 'rank' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="surface-card rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-[15px] font-bold">Bảng Xếp Hạng Sự Kiện 1 (Battle Royale)</h3>
              <SourceText src="CANON" />
            </div>
            <div className="overflow-x-auto rounded-xl border" style={{ borderColor: 'var(--border)' }}>
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr style={{ backgroundColor: 'var(--bg-soft)' }}>
                    <th className="py-2 px-3 text-xs font-bold border-b" style={{ borderColor: 'var(--border)' }}>Hạng</th>
                    <th className="py-2 px-3 text-xs font-bold border-b" style={{ borderColor: 'var(--border)' }}>Người Chơi</th>
                    <th className="py-2 px-3 text-xs font-bold border-b" style={{ borderColor: 'var(--border)' }}>Guild Sau Này</th>
                    <th className="py-2 px-3 text-xs font-bold border-b" style={{ borderColor: 'var(--border)' }}>Ghi Nhận</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRank.map((r) => (
                    <tr key={r[0]} className="border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
                      <td className="py-2 px-3 font-mono-data font-bold" style={{ color: 'var(--accent)' }}>{r[0]}</td>
                      <td className="py-2 px-3 font-semibold">{r[1]}</td>
                      <td className="py-2 px-3 text-xs" style={{ color: 'var(--text-muted)' }}>{r[2]}</td>
                      <td className="py-2 px-3 text-xs" style={{ color: 'var(--text-muted)' }}>{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="surface-card rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-[15px] font-bold">Hệ Thống Danh Hiệu &amp; 3 Cổng Unique</h3>
              <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>Verified</span>
            </div>
            <ul className="space-y-2.5 text-[13px] pl-4 list-disc leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <li>
                <strong style={{ color: 'var(--text)' }}>3 Cổng Unique Series:</strong> Thắng đơn độc (Solo) + Ngay lần thử đầu tiên (0 chết/0 rút) + Người đầu tiên toàn server.
              </li>
              <li>
                <strong style={{ color: 'var(--text)' }}>Đấu Trường Mùa (Tầng 2 Arena):</strong> Tranh hạng 1v1 / 2v2 / 5v5 không phạt chết, thưởng Danh hiệu &amp; Gold.
              </li>
              <li>
                <strong style={{ color: 'var(--text)' }}>Danh Hiệu Xấu (Red-Name):</strong> <em>Kẻ Phản Trắc</em> (3–5) → <em>Tội Đồ Khát Máu</em> (6–9) → <em>Tai Ương Vấy Máu</em> (10+), khóa cứng tới khi rửa tội.
              </li>
            </ul>
          </div>
        </div>
      )}
    </section>
  );
};

/* ==================== CHARACTERS VIEW ==================== */
export const CharactersView: React.FC<{
  searchTerm: string;
  onOpenDetail: (col: ModalCollection, id: string, visibleIds?: string[]) => void;
  onClearSearch: () => void;
}> = ({ searchTerm, onOpenDetail, onClearSearch }) => {
  const [cat, setCat] = useState('all');

  const filtered = NWO_DB.characters.filter((c) => {
    const catOk = cat === 'all' || c.g.split(' ').includes(cat);
    const termOk = matchesSearch(searchTerm, [
      c.id,
      c.name,
      c.age,
      c.rank,
      c.look,
      c.skills,
      c.xh,
      c.src,
      ...c.quotes,
    ]);
    return catOk && termOk;
  });

  const ids = filtered.map((c) => c.id);

  return (
    <section aria-label="Kho dữ liệu nhân vật và người chơi">
      <SectionHeader
        title="Kho Dữ Liệu Nhân Vật & Hồ Sơ Người Chơi"
        meta="Bấm thẻ để xem bảng chỉ số, xưng hô & nhảy chéo sang Bang hội / Nghề / Thú"
      />

      <SegmentedTabs
        active={cat}
        onChange={setCat}
        items={[
          { id: 'all', label: 'Tất cả (23)' },
          { id: 'maple-tree', label: 'Maple Tree' },
          { id: 'holy-sword', label: 'Thánh Kiếm Hội' },
          { id: 'flame-emperor', label: 'Viêm Đế' },
          { id: 's2-guilds', label: 'Liên cánh S2' },
          { id: 'player', label: 'Player Mẫu' },
          { id: 'adult', label: 'Nhóm 18+' },
          { id: 'sfw', label: '<18 SFW' },
        ]}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
        {filtered.length > 0 ? (
          filtered.map((c) => {
            const isAd = c.g.includes('adult');
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onOpenDetail('characters', c.id, ids)}
                className="surface-card-interactive rounded-xl p-4 text-left flex flex-col cursor-pointer"
              >
                <div className="flex items-center gap-1.5 text-[11px] mb-1.5 flex-wrap" style={{ color: 'var(--text-muted)' }}>
                  <SourceText src={c.src} />
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-data">{c.rank}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold" style={{ color: isAd ? 'var(--maple)' : 'var(--good)' }}>
                    {isAd ? '18+' : 'SFW'}
                  </span>
                </div>
                <h3 className="text-[14.5px] font-bold mb-1.5">{c.name}</h3>
                <p className="text-[12.8px] leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
                  {c.look}
                </p>
                <div
                  className="mt-auto pt-2.5 border-t flex items-center justify-between text-xs font-semibold"
                  style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}
                >
                  <span>Hồ sơ &amp; Liên kết chéo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })
        ) : (
          <EmptySearchState
            onReset={() => {
              setCat('all');
              onClearSearch();
            }}
          />
        )}
      </div>
    </section>
  );
};

/* ==================== BESTIARY VIEW ==================== */
export const BestiaryView: React.FC<{
  searchTerm: string;
  onOpenDetail: (col: ModalCollection, id: string, visibleIds?: string[]) => void;
  onClearSearch: () => void;
}> = ({ searchTerm, onOpenDetail, onClearSearch }) => {
  const [subTab, setSubTab] = useState<'npcs' | 'mobs' | 'pets'>('npcs');
  const [npcCat, setNpcCat] = useState<'all' | 'sys' | 't9' | 'street'>('all');
  const [mobCat, setMobCat] = useState<'all' | 'unique-boss' | 'event-boss' | 'field'>('all');

  const filteredNpcs = NWO_DB.npcs.filter((n) => {
    const catOk = npcCat === 'all' || n.cat === npcCat;
    const termOk = matchesSearch(searchTerm, [n.name, n.tag, n.role, n.gate, n.look, n.skills, ...n.quotes]);
    return catOk && termOk;
  });

  const filteredMobs = NWO_DB.mobs.filter((m) => {
    const catOk = mobCat === 'all' || m.cat === mobCat;
    const termOk = matchesSearch(searchTerm, [m.name, m.drop, m.desc, m.src]);
    return catOk && termOk;
  });

  const filteredPets = NWO_DB.pets.filter((p) =>
    matchesSearch(searchTerm, [p.name, p.tag, p.owner, p.desc]),
  );

  return (
    <section aria-label="NPC, Boss và Thú đồng hành">
      <SectionHeader
        title="NPC Database, Quái Vật, Boss & Thú Đồng Hành"
        meta="Đã lọc sạch mọi bí mật ẩn L0"
      />

      <SegmentedTabs
        active={subTab}
        onChange={setSubTab}
        items={[
          { id: 'npcs', label: '10 NPC Chủ Chốt' },
          { id: 'mobs', label: 'Boss & Quái Vật (10 Tầng)' },
          { id: 'pets', label: '6 Cụm Thú & Phương Tiện' },
        ]}
      />

      {subTab === 'npcs' && (
        <>
          <SegmentedTabs
            active={npcCat}
            onChange={setNpcCat}
            items={[
              { id: 'all', label: 'Tất cả (10)' },
              { id: 'sys', label: 'Admins & System' },
              { id: 't9', label: 'Chúa Tể Tầng 9' },
              { id: 'street', label: 'Đời Sống & Vùng Xám' },
            ]}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {filteredNpcs.length > 0 ? (
              filteredNpcs.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => onOpenDetail('npcs', n.id, filteredNpcs.map((x) => x.id))}
                  className="surface-card-interactive rounded-xl p-4 text-left flex flex-col cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-xs mb-1.5" style={{ color: 'var(--text-muted)' }}>
                    <SourceText src={n.src} />
                    <span aria-hidden="true">·</span>
                    <span>{n.tag}</span>
                  </div>
                  <h3 className="text-[15px] font-bold mb-1">{n.name}</h3>
                  <p className="text-xs font-semibold mb-1">{n.role}</p>
                  <p className="text-[13px] mb-3" style={{ color: 'var(--text-muted)' }}>
                    {n.gate}
                  </p>
                  <div
                    className="mt-auto pt-2.5 border-t flex items-center justify-between text-xs font-semibold"
                    style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}
                  >
                    <span>Xem chi tiết NPC</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))
            ) : (
              <EmptySearchState
                onReset={() => {
                  setNpcCat('all');
                  onClearSearch();
                }}
              />
            )}
          </div>
        </>
      )}

      {subTab === 'mobs' && (
        <>
          <SegmentedTabs
            active={mobCat}
            onChange={setMobCat}
            items={[
              { id: 'all', label: 'Tất cả' },
              { id: 'unique-boss', label: 'Boss Unique' },
              { id: 'event-boss', label: 'Boss Sự Kiện' },
              { id: 'field', label: 'Quái Dã Ngoại' },
            ]}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {filteredMobs.length > 0 ? (
              filteredMobs.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onOpenDetail('mobs', m.id, filteredMobs.map((x) => x.id))}
                  className="surface-card-interactive rounded-xl p-4 text-left flex flex-col cursor-pointer"
                >
                  <div className="text-xs mb-1.5">
                    <SourceText src={m.src} />
                  </div>
                  <h3 className="text-[15px] font-bold mb-1">{m.name}</h3>
                  <p className="text-xs mb-1.5" style={{ color: 'var(--text)' }}>
                    <strong>Drop:</strong> {m.drop}
                  </p>
                  <p className="text-[13px] leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
                    {m.desc}
                  </p>
                  <div
                    className="mt-auto pt-2.5 border-t flex items-center justify-between text-xs font-semibold"
                    style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}
                  >
                    <span>Xem Bestiary</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))
            ) : (
              <EmptySearchState
                onReset={() => {
                  setMobCat('all');
                  onClearSearch();
                }}
              />
            )}
          </div>
        </>
      )}

      {subTab === 'pets' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {filteredPets.length > 0 ? (
            filteredPets.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onOpenDetail('pets', p.id, filteredPets.map((x) => x.id))}
                className="surface-card-interactive rounded-xl p-4 text-left flex flex-col cursor-pointer"
              >
                <div className="text-xs font-semibold mb-1.5" style={{ color: 'var(--good)' }}>
                  {p.tag}
                </div>
                <h3 className="text-[15px] font-bold mb-1">{p.name}</h3>
                <p className="text-xs font-semibold mb-1.5">Chủ: {p.owner}</p>
                <p className="text-[13px] leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
                  {p.desc}
                </p>
                <div
                  className="mt-auto pt-2.5 border-t flex items-center justify-between text-xs font-semibold"
                  style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}
                >
                  <span>Chi tiết Bridge of Bonds</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            ))
          ) : (
            <EmptySearchState onReset={onClearSearch} />
          )}
        </div>
      )}
    </section>
  );
};

/* ==================== GUILDS VIEW ==================== */
export const GuildsView: React.FC<{
  searchTerm: string;
  onOpenDetail: (col: ModalCollection, id: string, visibleIds?: string[]) => void;
  onClearSearch: () => void;
}> = ({ searchTerm, onOpenDetail, onClearSearch }) => {
  const filtered = NWO_DB.guilds.filter((g) =>
    matchesSearch(searchTerm, [g.name, g.tag, g.turf, g.rel, g.desc, g.src]),
  );

  return (
    <section aria-label="Bang hội và thế lực">
      <SectionHeader
        title="10 Bang Hội & Thế Lực Song Giới"
        meta="Bấm từng bang hội để nhảy thẳng tới hồ sơ từng thành viên"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filtered.length > 0 ? (
          filtered.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => onOpenDetail('guilds', f.id, filtered.map((x) => x.id))}
              className="surface-card-interactive rounded-xl p-4 text-left flex flex-col cursor-pointer"
            >
              <div className="flex items-center gap-2 text-xs mb-1.5" style={{ color: 'var(--text-muted)' }}>
                <SourceText src={f.src} />
                <span aria-hidden="true">·</span>
                <span>{f.tag}</span>
              </div>
              <h3 className="text-[15.5px] font-bold mb-1.5">{f.name}</h3>
              <p className="text-[13px] leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
                {f.desc}
              </p>
              <div
                className="mt-auto pt-2.5 border-t flex items-center justify-between text-xs font-semibold"
                style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}
              >
                <span>Thành viên &amp; Cơ ngơi</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          ))
        ) : (
          <EmptySearchState onReset={onClearSearch} />
        )}
      </div>
    </section>
  );
};

/* ==================== ARSENAL VIEW ==================== */
export const ArsenalView: React.FC<{
  searchTerm: string;
  onOpenDetail: (col: ModalCollection, id: string, visibleIds?: string[]) => void;
  onClearSearch: () => void;
}> = ({ searchTerm, onOpenDetail, onClearSearch }) => {
  const [subTab, setSubTab] = useState<'main' | 'sub' | 'hidden' | 'items'>('main');
  const [mainCat, setMainCat] = useState<'all' | 'tank' | 'melee' | 'ranged' | 'support'>('all');
  const [subCat, setSubCat] = useState<'all' | 'craft' | 'art' | 'gather' | 'utility'>('all');

  const filteredMain = NWO_DB.classes.filter((c) => {
    const catOk = mainCat === 'all' || c.g === mainCat;
    const termOk = matchesSearch(searchTerm, [c.name, c.loop, c.buff, c.nerf, c.evo, c.syn, c.src]);
    return catOk && termOk;
  });

  const filteredSub = NWO_DB.subJobs.filter((s) => {
    const catOk = subCat === 'all' || s.g === subCat;
    const termOk = matchesSearch(searchTerm, [s.name, s.loop, s.bonus]);
    return catOk && termOk;
  });

  const filteredHidden = HIDDEN_SKILLS.filter((h) =>
    matchesSearch(searchTerm, [h.name, h.tag, h.skills, h.trigger, h.balance]),
  );

  const filteredItems = NWO_DB.items.filter((it) =>
    matchesSearch(searchTerm, [it.name, it.tier, it.desc, it.src]),
  );

  return (
    <section aria-label="36 Chức nghiệp, kỹ năng ẩn và trang bị">
      <SectionHeader
        title="36 Chức Nghiệp, Kỹ Năng Ẩn & Trang Bị"
        meta="Liên kết trực tiếp với 23 hồ sơ nhân vật"
      />

      <SegmentedTabs
        active={subTab}
        onChange={setSubTab}
        items={[
          { id: 'main', label: '18 Nghề Chính' },
          { id: 'sub', label: '18 Nghề Phụ' },
          { id: 'hidden', label: '6 Nhánh Kỹ Năng Ẩn' },
          { id: 'items', label: 'Trang Bị & Vật Phẩm' },
        ]}
      />

      {subTab === 'main' && (
        <>
          <SegmentedTabs
            active={mainCat}
            onChange={setMainCat}
            items={[
              { id: 'all', label: 'Tất cả (19)' },
              { id: 'tank', label: 'Tiên Phong' },
              { id: 'melee', label: 'Cận Chiến' },
              { id: 'ranged', label: 'Tầm Xa & Phép' },
              { id: 'support', label: 'Hỗ Trợ & Dị Biệt' },
            ]}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {filteredMain.length > 0 ? (
              filteredMain.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onOpenDetail('classes', m.id, filteredMain.map((x) => x.id))}
                  className="surface-card-interactive rounded-xl p-4 text-left flex flex-col cursor-pointer"
                >
                  <div className="text-xs mb-1.5">
                    <SourceText src={m.src} />
                  </div>
                  <h3 className="text-[14.5px] font-bold mb-1.5">{m.name}</h3>
                  <p className="text-[12.8px] mb-1" style={{ color: 'var(--text-muted)' }}>
                    <strong style={{ color: 'var(--text)' }}>Buff:</strong> {m.buff}
                  </p>
                  <p className="text-[12.8px] mb-3" style={{ color: 'var(--text-muted)' }}>
                    <strong style={{ color: 'var(--text)' }}>Nerf:</strong> {m.nerf}
                  </p>
                  <div
                    className="mt-auto pt-2.5 border-t flex items-center justify-between text-xs font-semibold"
                    style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}
                  >
                    <span>Chuyển chức &amp; Phối nghề</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))
            ) : (
              <EmptySearchState
                onReset={() => {
                  setMainCat('all');
                  onClearSearch();
                }}
              />
            )}
          </div>
        </>
      )}

      {subTab === 'sub' && (
        <>
          <SegmentedTabs
            active={subCat}
            onChange={setSubCat}
            items={[
              { id: 'all', label: 'Tất cả (18)' },
              { id: 'craft', label: 'Chế Tác' },
              { id: 'art', label: 'Ẩm Thực & Nghệ Thuật' },
              { id: 'gather', label: 'Khai Thác' },
              { id: 'utility', label: 'Khám Phá & Ngầm' },
            ]}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {filteredSub.length > 0 ? (
              filteredSub.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onOpenDetail('subJobs', s.id, filteredSub.map((x) => x.id))}
                  className="surface-card-interactive rounded-xl p-4 text-left flex flex-col cursor-pointer"
                >
                  <div className="text-xs font-mono-data font-semibold mb-1.5" style={{ color: 'var(--good)' }}>
                    Job Lv.1–100
                  </div>
                  <h3 className="text-[14.5px] font-bold mb-1.5">{s.name}</h3>
                  <p className="text-[13px] leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
                    {s.bonus}
                  </p>
                  <div
                    className="mt-auto pt-2.5 border-t flex items-center justify-between text-xs font-semibold"
                    style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}
                  >
                    <span>Xem vòng lặp thao tác</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))
            ) : (
              <EmptySearchState
                onReset={() => {
                  setSubCat('all');
                  onClearSearch();
                }}
              />
            )}
          </div>
        </>
      )}

      {subTab === 'hidden' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {filteredHidden.length > 0 ? (
            filteredHidden.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => onOpenDetail('hiddenSkills', h.id, filteredHidden.map((x) => x.id))}
                className="surface-card-interactive rounded-xl p-4 text-left flex flex-col cursor-pointer"
              >
                <div className="text-xs font-semibold mb-1.5" style={{ color: 'var(--accent)' }}>
                  {h.tag}
                </div>
                <h3 className="text-[14.5px] font-bold mb-1">{h.name}</h3>
                <p className="text-xs font-semibold mb-1.5">{h.skills}</p>
                <p className="text-[13px] leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
                  {h.trigger}
                </p>
                <div
                  className="mt-auto pt-2.5 border-t flex items-center justify-between text-xs font-semibold"
                  style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}
                >
                  <span>Hướng kích hoạt</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            ))
          ) : (
            <EmptySearchState onReset={onClearSearch} />
          )}
        </div>
      )}

      {subTab === 'items' && (
        <>
          <div className="surface-card rounded-xl p-4 mb-4">
            <h3 className="text-sm font-bold mb-1.5">7 Bậc Phẩm Chất &amp; Cơ Chế Hư Hại 4 Bậc</h3>
            <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <code className="font-mono-data text-xs">Common (Trắng)</code> →{' '}
              <code className="font-mono-data text-xs">Uncommon (Lục)</code> →{' '}
              <code className="font-mono-data text-xs">Rare (Lam)</code> →{' '}
              <code className="font-mono-data text-xs">Epic (Tím)</code> →{' '}
              <code className="font-mono-data text-xs">Legendary (Cam)</code> →{' '}
              <code className="font-mono-data text-xs">Mythic/Relic (Đỏ Vàng)</code> →{' '}
              <code className="font-mono-data text-xs">Unique Series (1 bộ/server)</code>. Cường hóa{' '}
              <code className="font-mono-data text-xs">+1..+10</code> rủi ro rạn phôi từ{' '}
              <code className="font-mono-data text-xs">+6</code> nếu thiếu Đá Bảo Hộ.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {filteredItems.length > 0 ? (
              filteredItems.map((it) => (
                <div key={it.id} className="surface-card rounded-xl p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                    <SourceText src={it.src} />
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold" style={{ color: 'var(--gold)' }}>
                      {it.tier}
                    </span>
                  </div>
                  <h3 className="text-[15px] font-bold">{it.name}</h3>
                  <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {it.desc}
                  </p>
                </div>
              ))
            ) : (
              <EmptySearchState onReset={onClearSearch} />
            )}
          </div>
        </>
      )}
    </section>
  );
};

/* ==================== WIKI VIEW ==================== */
export const WikiView: React.FC<{
  searchTerm: string;
  onClearSearch: () => void;
}> = ({ searchTerm, onClearSearch }) => {
  const [subTab, setSubTab] = useState<'tips' | 'guide' | 'schema'>('tips');
  const [tipCat, setTipCat] = useState<'all' | 'build' | 'survive' | 'life' | 'rp'>('all');

  const filteredTips = NWO_DB.tips.filter((t) => {
    const catOk = tipCat === 'all' || t.cat === tipCat;
    const termOk = matchesSearch(searchTerm, [t.title, t.badge, t.body, t.cat]);
    return catOk && termOk;
  });

  return (
    <section aria-label="Bách khoa toàn thư, mẹo chơi và schema dữ liệu">
      <SectionHeader
        title="Bách Khoa Toàn Thư, Mẹo Chơi NWO & Kiến Trúc Database"
        meta="Chuẩn hóa nhãn nguồn & tường lửa chống spoil L0"
      />

      <SegmentedTabs
        active={subTab}
        onChange={setSubTab}
        items={[
          { id: 'tips', label: '12 Mẹo Chơi NWO' },
          { id: 'guide', label: 'Quy Tắc Lore & Nhập Vai' },
          { id: 'schema', label: 'Database Schema & Kiến Trúc Mở Rộng' },
        ]}
      />

      {subTab === 'tips' && (
        <>
          <SegmentedTabs
            active={tipCat}
            onChange={setTipCat}
            items={[
              { id: 'all', label: 'Tất cả' },
              { id: 'build', label: 'Builds & Unique' },
              { id: 'survive', label: 'Sinh tồn & PK' },
              { id: 'life', label: 'Nghề phụ & Kinh tế' },
              { id: 'rp', label: 'Nhập vai & OOC' },
            ]}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredTips.length > 0 ? (
              filteredTips.map((t) => (
                <div key={t.title} className="surface-card rounded-xl p-4 space-y-1.5">
                  <div className="text-xs font-semibold" style={{ color: 'var(--gold)' }}>
                    {t.badge}
                  </div>
                  <h3 className="text-[14.5px] font-bold">{t.title}</h3>
                  <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {t.body}
                  </p>
                </div>
              ))
            ) : (
              <EmptySearchState
                onReset={() => {
                  setTipCat('all');
                  onClearSearch();
                }}
              />
            )}
          </div>
        </>
      )}

      {subTab === 'guide' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="surface-card rounded-2xl p-5">
            <h3 className="text-[15.5px] font-bold mb-3">Nhãn Nguồn &amp; Bảo Toàn Tính Liên Tục</h3>
            <ul className="space-y-2 text-[13px] pl-4 list-disc leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <li>
                <SourceText src="CANON" />: Dữ kiện chính thức từ Anime S1–S2 &amp; Light/Web Novel.
              </li>
              <li>
                <SourceText src="EXPANDED" />: Cơ chế MMO, 18 nghề phụ, Đấu trường T2, Sát nghiệp PK &amp; Tokyo Z1–Z8 mở rộng logic thế giới.
              </li>
              <li>
                <SourceText src="ORIGINAL" />: Nhân vật bổ sung (Kurogane, Reika, Souma, Haruka, Lyra), Vùng Xám D8 &amp; 8 Cổng Ẩn.
              </li>
              <li>
                <strong style={{ color: 'var(--text)' }}>Tường lửa dữ liệu:</strong> Mọi suy nghĩ{' '}
                <code className="font-mono-data text-xs">*...*</code> của User và bí mật{' '}
                <code className="font-mono-data text-xs">L0</code> được niêm phong tuyệt đối.
              </li>
            </ul>
          </div>

          <div className="surface-card rounded-2xl p-5">
            <h3 className="text-[15.5px] font-bold mb-3">Cú Pháp OOC &amp; Lưu Chuyển Sinh 69 Lượt</h3>
            <ul className="space-y-2 text-[13px] pl-4 list-disc leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <li>
                <code className="font-mono-data text-xs">[Retcon: ...]</code> ·{' '}
                <code className="font-mono-data text-xs">[DIRECTOR: ...]</code> ·{' '}
                <code className="font-mono-data text-xs">(OOC: tua tới 20:00 ...)</code>
              </li>
              <li>
                <strong style={{ color: 'var(--text)' }}>6 câu sửa nhanh:</strong>{' '}
                <code className="font-mono-data text-xs">cấm từ [X, Y]</code> ·{' '}
                <code className="font-mono-data text-xs">phá lặp</code> ·{' '}
                <code className="font-mono-data text-xs">sót hành động</code> ·{' '}
                <code className="font-mono-data text-xs">NPC reset</code> ·{' '}
                <code className="font-mono-data text-xs">xóa hào quang</code> ·{' '}
                <code className="font-mono-data text-xs">trả NPC về lịch riêng</code>.
              </li>
              <li>
                <strong style={{ color: 'var(--text)' }}>Mốc 69, 138, 207...:</strong> Lulu xuất 4 tấm{' '}
                <code className="font-mono-data text-xs">Patch_1..4</code> (nhắn <code className="font-mono-data text-xs">Tiếp</code> nếu chia đợt). Soi lỗi:{' '}
                <code className="font-mono-data text-xs">/lulu</code>.
              </li>
            </ul>
          </div>
        </div>
      )}

      {subTab === 'schema' && (
        <div className="space-y-3.5">
          <div className="surface-card rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <h3 className="text-[15.5px] font-bold">
                Kiến Trúc Cơ Sở Dữ Liệu Dạng Module (<code className="font-mono-data text-xs">NWO_DB</code> Relational Schema)
              </h3>
              <span className="text-xs font-semibold" style={{ color: 'var(--good)' }}>
                Extensible
              </span>
            </div>
            <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Toàn bộ cổng thông tin chạy trên một Object Database chuẩn hóa <code className="font-mono-data text-xs">NWO_DB</code> gồm 9 bảng liên kết bằng khóa ngoại (<code className="font-mono-data text-xs">guildId</code>, <code className="font-mono-data text-xs">classId</code>, <code className="font-mono-data text-xs">petId</code>, <code className="font-mono-data text-xs">zoneId</code>, <code className="font-mono-data text-xs">memberIds</code>), giúp mọi chỉnh sửa tự động cập nhật chéo toàn trang.
            </p>
          </div>
          <pre
            className="rounded-2xl p-4 font-mono-data text-xs leading-relaxed overflow-x-auto border"
            style={{
              backgroundColor: 'var(--term-bg)',
              color: '#e2e8f0',
              borderColor: 'rgba(56, 189, 248, 0.28)',
            }}
          >
            {JSON.stringify(NWO_SCHEMA_BLUEPRINT, null, 2)}
          </pre>
        </div>
      )}
    </section>
  );
};
