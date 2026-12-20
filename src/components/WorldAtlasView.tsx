import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { NWO_DB } from '../data/nwoDb';
import type { ModalCollection } from '../types/nwo';
import { matchesSearch } from '../utils/storage';
import { EmptySearchState, SectionHeader, SegmentedTabs, SourceText } from './UiAtoms';

interface WorldAtlasViewProps {
  searchTerm: string;
  onOpenDetail: (col: ModalCollection, id: string, visibleIds?: string[]) => void;
  onClearSearch: () => void;
}

export const WorldAtlasView: React.FC<WorldAtlasViewProps> = ({
  searchTerm,
  onOpenDetail,
  onClearSearch,
}) => {
  const [zoneCat, setZoneCat] = useState<'all' | 'low' | 'mid' | 'high' | 'special'>('all');
  const [gateCat, setGateCat] = useState<'all' | 'lore' | 'lethal' | 'adult'>('all');

  const filteredZones = NWO_DB.zones.filter((z) => {
    const catOk = zoneCat === 'all' || z.cat === zoneCat;
    const termOk = matchesSearch(searchTerm, [z.id, z.title, z.badge, z.dna, z.phy, z.spots, z.src]);
    return catOk && termOk;
  });

  const filteredGates = NWO_DB.gates.filter((g) => {
    const catOk = gateCat === 'all' || g.cat.split(' ').includes(gateCat);
    const termOk = matchesSearch(searchTerm, [g.id, g.name, g.risk, g.mode, g.desc, g.rule, g.src]);
    return catOk && termOk;
  });

  const zoneIds = filteredZones.map((z) => z.id);
  const gateIds = filteredGates.map((g) => g.id);

  return (
    <section aria-label="Bản Đồ Thế Giới và 8 Cổng Ẩn">
      <SectionHeader
        title="Bản Đồ Tương Tác Song Giới (World Atlas)"
        meta="Chọn tầng trên tháp phân tầng hoặc thẻ khu vực để mở chi tiết"
      />

      <div className="surface-card rounded-2xl p-4 sm:p-5 mb-5 grid grid-cols-1 lg:grid-cols-[330px_1fr] gap-5 items-start">
        <svg
          className="w-full h-auto block rounded-xl border"
          style={{ backgroundColor: 'var(--term-bg)', borderColor: 'var(--border)' }}
          viewBox="0 0 320 340"
          role="img"
          aria-label="Bản đồ phân tầng NewWorld Online gồm 10 tầng, vùng ngầm D8 và Tokyo"
        >
          <defs>
            <linearGradient id="towerGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="320" height="340" fill="url(#towerGrad)" />
          <text x="16" y="22" fill="#7dd3fc" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            NEWWORLD ONLINE · 10 TẦNG + D8 + TOKYO
          </text>
          <g className="svg-node" onClick={() => onOpenDetail('zones', 'Z910')}>
            <rect x="20" y="34" width="280" height="32" rx="7" fill="#1e293b" stroke="#f59e0b" />
            <text x="32" y="54" fill="#fde68a" fontSize="11.2" fontWeight="700">
              T9–T10 · Song Quốc Băng Hỏa &amp; Ma Thành (x2.5)
            </text>
          </g>
          <g className="svg-node" onClick={() => onOpenDetail('zones', 'Z8')}>
            <rect x="20" y="72" width="280" height="30" rx="7" fill="#0c4a6e" stroke="#38bdf8" />
            <text x="32" y="91" fill="#bae6fd" fontSize="11.2" fontWeight="700">
              T8 · Đại Dương Vực Sâu 3D · Oxy (x2.2)
            </text>
          </g>
          <g className="svg-node" onClick={() => onOpenDetail('zones', 'Z7')}>
            <rect x="20" y="108" width="280" height="30" rx="7" fill="#064e3b" stroke="#34d399" />
            <text x="32" y="127" fill="#a7f3d0" fontSize="11.2" fontWeight="700">
              T7 · Bảo Tồn Thú &amp; Thư Viện · Pet (x2.2)
            </text>
          </g>
          <g className="svg-node" onClick={() => onOpenDetail('zones', 'Z56')}>
            <rect x="20" y="144" width="280" height="32" rx="7" fill="#312e81" stroke="#a78bfa" />
            <text x="32" y="164" fill="#ddd6fe" fontSize="11.2" fontWeight="700">
              T5–T6 · Vương Quốc Mây &amp; Đất Nguyền Ma (x2.0)
            </text>
          </g>
          <g className="svg-node" onClick={() => onOpenDetail('zones', 'Z4')}>
            <rect x="20" y="182" width="280" height="30" rx="7" fill="#4c1d3d" stroke="#f472b6" />
            <text x="32" y="201" fill="#fbcfe8" fontSize="11.2" fontWeight="700">
              T4 · Kinh Đô Edo Đêm Vĩnh Hằng (x1.8)
            </text>
          </g>
          <g className="svg-node" onClick={() => onOpenDetail('zones', 'Z3')}>
            <rect x="20" y="218" width="280" height="30" rx="7" fill="#451a03" stroke="#fbbf24" />
            <text x="32" y="237" fill="#fef3c7" fontSize="11.2" fontWeight="700">
              T3 · Đế Quốc Cơ Khí Steampunk (x1.5)
            </text>
          </g>
          <g className="svg-node" onClick={() => onOpenDetail('zones', 'Z2')}>
            <rect x="20" y="254" width="182" height="30" rx="7" fill="#1e3a5f" stroke="#60a5fa" />
            <text x="30" y="273" fill="#dbeafe" fontSize="11" fontWeight="700">
              T2 · Thủ Đô Đá &amp; Guild (x1.2)
            </text>
          </g>
          <g className="svg-node" onClick={() => onOpenDetail('zones', 'D8')}>
            <rect x="208" y="254" width="92" height="30" rx="7" fill="#270917" stroke="#fb7185" />
            <text x="218" y="273" fill="#fecdd3" fontSize="10.5" fontWeight="700">
              D8 · Ngầm
            </text>
          </g>
          <g className="svg-node" onClick={() => onOpenDetail('zones', 'Z1')}>
            <rect x="20" y="290" width="182" height="34" rx="7" fill="#065f46" stroke="#6ee7b7" />
            <text x="30" y="311" fill="#ecfdf5" fontSize="11" fontWeight="700">
              T1 · Thị Trấn Khởi Đầu (x1.0)
            </text>
          </g>
          <g className="svg-node" onClick={() => onOpenDetail('zones', 'TOKYO')}>
            <rect x="208" y="290" width="92" height="34" rx="7" fill="#0f172a" stroke="#94a3b8" />
            <text x="216" y="311" fill="#e2e8f0" fontSize="10.5" fontWeight="700">
              Tokyo Z1–8
            </text>
          </g>
        </svg>

        <div className="flex flex-col h-full justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="text-base font-bold">Cách Đọc Hệ Tọa Độ Song Giới</h3>
              <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                Source Verified
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Mỗi tầng NWO vận hành quy luật vật lý riêng biệt và tách biệt hoàn toàn với 8 phân khu Tokyo ngoài đời thực (<code className="font-mono-data px-1 py-0.5 rounded text-xs" style={{ backgroundColor: 'var(--bg-soft)', color: 'var(--accent)' }}>Z1..Z8</code>). Vùng ngầm <code className="font-mono-data px-1 py-0.5 rounded text-xs" style={{ backgroundColor: 'var(--bg-soft)', color: 'var(--accent)' }}>D8</code> nằm dưới cống thoát nước Thủ Đô Đá Tầng 2, không có vệ binh tuần tra.
            </p>
            <ul className="mt-3 space-y-1.5 text-sm pl-4 list-disc" style={{ color: 'var(--text-muted)' }}>
              <li><strong style={{ color: 'var(--text)' }}>T5 (Mây đàn hồi):</strong> 0％ sát thương rơi.</li>
              <li><strong style={{ color: 'var(--text)' }}>T6 (Đất Nguyền):</strong> Bóng ma miễn nhiễm đòn vật lý thường — cần Phép/Thánh/Bùa/Độc.</li>
              <li><strong style={{ color: 'var(--text)' }}>T8 (Đại Dương):</strong> Bơi 3D tính Oxy, giáp nặng tụt tốc x0.3.</li>
              <li><strong style={{ color: 'var(--text)' }}>T10 (Ma Thành):</strong> Cấm bay cục bộ, hành lang hẹp, thuê thú cưỡi.</li>
            </ul>
          </div>

          <div>
            <SegmentedTabs
              active={zoneCat}
              onChange={setZoneCat}
              items={[
                { id: 'all', label: 'Tất cả (10)' },
                { id: 'low', label: 'Tầng 1–3' },
                { id: 'mid', label: 'Tầng 4–6' },
                { id: 'high', label: 'Tầng 7–10' },
                { id: 'special', label: 'D8 & Tokyo' },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
        {filteredZones.length > 0 ? (
          filteredZones.map((z) => (
            <button
              key={z.id}
              type="button"
              onClick={() => onOpenDetail('zones', z.id, zoneIds)}
              className="surface-card-interactive rounded-xl p-4 text-left flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div className="flex items-center gap-2 text-xs mb-1.5" style={{ color: 'var(--text-muted)' }}>
                <SourceText src={z.src} />
                <span aria-hidden="true">·</span>
                <span className="font-mono-data">{z.badge}</span>
              </div>
              <h3 className="text-[15px] font-bold mb-1.5" style={{ color: 'var(--text)' }}>
                {z.title}
              </h3>
              <p className="text-[13px] leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
                {z.dna}
              </p>
              <div
                className="mt-auto pt-2.5 border-t flex items-center justify-between text-xs font-semibold"
                style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}
              >
                <span>Mở chi tiết địa điểm</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          ))
        ) : (
          <EmptySearchState
            onReset={() => {
              setZoneCat('all');
              onClearSearch();
            }}
          />
        )}
      </div>

      <SectionHeader
        title="8 Cổng Ẩn Không Gian (GATE_01 → GATE_08)"
        meta="Expanded / Original · Lối rẽ dị giới"
      />

      <SegmentedTabs
        active={gateCat}
        onChange={setGateCat}
        items={[
          { id: 'all', label: 'Tất cả (8)' },
          { id: 'lore', label: 'Dị giới / Đa vũ trụ' },
          { id: 'lethal', label: 'Nguy hiểm cao / Red Gate' },
          { id: 'adult', label: 'Mở rộng 18+' },
        ]}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {filteredGates.length > 0 ? (
          filteredGates.map((g) => {
            const isLethal = g.cat.includes('lethal');
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => onOpenDetail('gates', g.id, gateIds)}
                className="surface-card-interactive rounded-xl p-4 text-left flex flex-col cursor-pointer"
              >
                <div className="flex items-center gap-2 text-xs mb-1.5" style={{ color: 'var(--text-muted)' }}>
                  <SourceText src={g.src} />
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold" style={{ color: isLethal ? 'var(--danger)' : 'var(--gold)' }}>
                    {g.risk}
                  </span>
                </div>
                <h3 className="text-[14.5px] font-bold mb-1.5" style={{ color: 'var(--text)' }}>
                  {g.id} · {g.name}
                </h3>
                <p className="text-[13px] leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
                  {g.desc}
                </p>
                <div
                  className="mt-auto pt-2.5 border-t flex items-center justify-between text-xs font-semibold"
                  style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}
                >
                  <span>Xem luật Cổng Ẩn</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })
        ) : (
          <EmptySearchState
            onReset={() => {
              setGateCat('all');
              onClearSearch();
            }}
          />
        )}
      </div>
    </section>
  );
};
