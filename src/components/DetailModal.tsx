import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Link2, X, CornerUpLeft } from 'lucide-react';
import { HIDDEN_SKILLS, NWO_DB } from '../data/nwoDb';
import type { ModalCollection, ModalTarget } from '../types/nwo';
import { SourceText } from './UiAtoms';

interface DetailModalProps {
  target: ModalTarget | null;
  canGoBack: boolean;
  onGoBack: () => void;
  onClose: () => void;
  onStep: (delta: number) => void;
  onJump: (col: ModalCollection, id: string) => void;
}

const byId = <T extends { id: string }>(arr: T[], id: string): T | undefined =>
  arr.find((x) => x.id === id);

export const DetailModal: React.FC<DetailModalProps> = ({
  target,
  canGoBack,
  onGoBack,
  onClose,
  onStep,
  onJump,
}) => {
  useEffect(() => {
    if (!target) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onStep(1);
      else if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [target, onClose, onStep]);

  if (!target) return null;

  const currentId = target.ids[target.idx];
  const crossBtn = (col: ModalCollection, id: string, label: string) => (
    <button
      key={`${col}-${id}`}
      type="button"
      onClick={() => onJump(col, id)}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
      style={{
        backgroundColor: 'var(--bg-solid)',
        color: 'var(--accent)',
        border: '1px solid var(--border-strong)',
      }}
    >
      <Link2 className="w-3 h-3" /> {label}
    </button>
  );

  const sectionBox = (heading: string, children: React.ReactNode) => (
    <div
      className="rounded-xl p-3.5 border space-y-1.5"
      style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
    >
      <h4
        className="text-[11px] font-extrabold tracking-wider uppercase"
        style={{ color: 'var(--accent)' }}
      >
        {heading}
      </h4>
      <div className="text-[13.5px] leading-relaxed">{children}</div>
    </div>
  );

  let title = '';
  let sub = '';
  let body: React.ReactNode = null;

  if (target.col === 'zones') {
    const z = byId(NWO_DB.zones, currentId);
    if (z) {
      title = z.title;
      sub = `${z.badge} · ${z.src}`;
      body = (
        <div className="space-y-3">
          {sectionBox(
            'Phân Loại & Kiểm Soát',
            <>
              <p>
                <SourceText src={z.src} /> · <strong>Territory:</strong> {z.control}
              </p>
              <p>
                <strong>An ninh:</strong> {z.sec}
              </p>
            </>,
          )}
          {sectionBox('Vật Lý & Di Chuyển', <p>{z.phy}</p>)}
          {sectionBox('Nhịp Sống Địa Phương (LOCAL-DNA)', <p>{z.dna}</p>)}
          {sectionBox('Tụ Điểm Quan Trọng', <p>{z.spots}</p>)}
        </div>
      );
    }
  } else if (target.col === 'gates') {
    const g = byId(NWO_DB.gates, currentId);
    if (g) {
      title = `${g.id} · ${g.name}`;
      sub = `${g.mode} · Rủi ro: ${g.risk}`;
      body = (
        <div className="space-y-3">
          {sectionBox(
            'Bối Cảnh Dị Biến',
            <p>
              <SourceText src={g.src} /> · {g.desc}
            </p>,
          )}
          {sectionBox('Quy Tắc & Khóa Đăng Xuất', <p>{g.rule}</p>)}
        </div>
      );
    }
  } else if (target.col === 'characters') {
    const c = byId(NWO_DB.characters, currentId);
    if (c) {
      const guild = byId(NWO_DB.guilds, c.guildId);
      const cls = byId(NWO_DB.classes, c.classId);
      const pet = byId(NWO_DB.pets, c.petId);
      const zone = byId(NWO_DB.zones, c.zoneId);
      const isAdult = c.g.includes('adult');
      title = c.name;
      sub = `${c.age} · ${c.rank}`;
      body = (
        <div className="space-y-3">
          {sectionBox(
            'Liên Kết Chéo (Cross-Links)',
            <>
              <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
                <SourceText src={c.src} />
                <span aria-hidden="true">·</span>
                <span
                  className="font-semibold"
                  style={{ color: isAdult ? 'var(--maple)' : 'var(--good)' }}
                >
                  {isAdult ? '18+ Mở khóa tuyến trưởng thành' : 'Khóa cứng SFW (<18)'}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {guild && crossBtn('guilds', guild.id, `Bang: ${guild.name}`)}
                {cls && crossBtn('classes', cls.id, `Nghề: ${cls.name}`)}
                {pet && crossBtn('pets', pet.id, `Thú: ${pet.name}`)}
                {zone && crossBtn('zones', zone.id, `Tọa độ: ${zone.id}`)}
              </div>
            </>,
          )}
          {sectionBox('Ngoại Hình (BODY-TRACE)', <p>{c.look}</p>)}
          {sectionBox(
            'Biểu Đồ Chỉ Số Tham Chiếu',
            <div className="space-y-1.5 pt-1">
              {Object.entries(c.stats).map(([k, v]) => (
                <div key={k} className="flex items-center gap-2.5 text-xs font-mono-data">
                  <span className="w-24 font-bold shrink-0">
                    {k} ({v})
                  </span>
                  <div
                    className="flex-1 h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: 'rgba(148, 163, 184, 0.24)' }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.min(100, v)}%`,
                        background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>,
          )}
          {sectionBox('Bộ Kỹ Năng Tiêu Biểu', <p>{c.skills}</p>)}
          {sectionBox(
            'Xưng Hô (XH-MATRIX) & Thoại Mẫu',
            <>
              <p>{c.xh}</p>
              <div className="space-y-1.5 mt-2">
                {c.quotes.map((q, idx) => (
                  <blockquote
                    key={idx}
                    className="px-3 py-2 rounded-lg italic text-xs border"
                    style={{
                      backgroundColor: 'var(--bg-solid)',
                      borderColor: 'var(--border-strong)',
                    }}
                  >
                    {q}
                  </blockquote>
                ))}
              </div>
            </>,
          )}
        </div>
      );
    }
  } else if (target.col === 'guilds') {
    const f = byId(NWO_DB.guilds, currentId);
    if (f) {
      title = f.name;
      sub = `${f.tag} · ${f.src}`;
      body = (
        <div className="space-y-3">
          {sectionBox(
            'Tổng Quan',
            <p>
              <SourceText src={f.src} /> · {f.desc}
            </p>,
          )}
          {sectionBox(
            'Thành Viên Tiêu Biểu (Bấm Để Mở Hồ Sơ)',
            f.members.length > 0 ? (
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {f.members.map((mid) => {
                  const m = byId(NWO_DB.characters, mid);
                  return m
                    ? crossBtn('characters', m.id, m.name.split('(')[0].trim())
                    : null;
                })}
              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)' }}>
                Chưa liệt kê thành viên chi tiết trong nhóm này.
              </p>
            ),
          )}
          {sectionBox('Cơ Ngơi & Tài Nguyên', <p>{f.turf}</p>)}
          {sectionBox('Ngoại Giao & Quan Hệ Chéo', <p>{f.rel}</p>)}
        </div>
      );
    }
  } else if (target.col === 'npcs') {
    const n = byId(NWO_DB.npcs, currentId);
    if (n) {
      title = n.name;
      sub = `${n.tag} · ${n.role}`;
      body = (
        <div className="space-y-3">
          {sectionBox(
            'Lịch Trình & Ngoại Hình',
            <>
              <p>
                <SourceText src={n.src} /> · <strong>Vị trí:</strong> {n.gate}
              </p>
              <p>{n.look}</p>
            </>,
          )}
          {sectionBox('Chuyên Môn', <p>{n.skills}</p>)}
          {sectionBox(
            'Thoại Mẫu',
            <div className="space-y-1.5">
              {n.quotes.map((q, idx) => (
                <blockquote
                  key={idx}
                  className="px-3 py-2 rounded-lg italic text-xs border"
                  style={{
                    backgroundColor: 'var(--bg-solid)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  {q}
                </blockquote>
              ))}
            </div>,
          )}
        </div>
      );
    }
  } else if (target.col === 'mobs') {
    const m = byId(NWO_DB.mobs, currentId);
    if (m) {
      const zone = byId(NWO_DB.zones, m.zoneId);
      title = m.name;
      sub = `Bestiary · ${m.src}`;
      body = (
        <div className="space-y-3">
          {sectionBox(
            'Đặc Điểm & Địa Bàn',
            <>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <SourceText src={m.src} />
                {zone && crossBtn('zones', zone.id, zone.title)}
              </div>
              <p>{m.desc}</p>
            </>,
          )}
          {sectionBox('Phần Thưởng / Drop Tiêu Biểu', <p className="font-semibold">{m.drop}</p>)}
        </div>
      );
    }
  } else if (target.col === 'pets') {
    const p = byId(NWO_DB.pets, currentId);
    if (p) {
      title = p.name;
      sub = `${p.tag} · Chủ: ${p.owner}`;
      body = (
        <div className="space-y-3">
          {sectionBox('Kỹ Năng & Công Năng', <p>{p.desc}</p>)}
          {sectionBox(
            'Cơ Chế Nhẫn Bridge of Bonds',
            <p>
              Mỗi người gắn tối đa 1 thú chính, nhưng được phép tháo nhẫn cho đồng đội mượn tạm trong trận để tạo đột biến đội hình.
            </p>,
          )}
        </div>
      );
    }
  } else if (target.col === 'classes') {
    const c = byId(NWO_DB.classes, currentId);
    if (c) {
      title = c.name;
      sub = `Chức nghiệp · ${c.src}`;
      body = (
        <div className="space-y-3">
          {sectionBox(
            'Vòng Lặp Vận Hành',
            <p>
              <SourceText src={c.src} /> · {c.loop}
            </p>,
          )}
          {sectionBox('Ưu Thế (Buff)', <p>{c.buff}</p>)}
          {sectionBox('Giới Hạn & Khắc Chế (Nerf)', <p>{c.nerf}</p>)}
          {sectionBox(
            'Chuyển Chức (Lv.25+) & Phối Nghề Phụ',
            <>
              <p>
                <strong>Nhánh:</strong> {c.evo}
              </p>
              <p>
                <strong>Gợi ý phối:</strong> {c.syn}
              </p>
            </>,
          )}
        </div>
      );
    }
  } else if (target.col === 'subJobs') {
    const s = byId(NWO_DB.subJobs, currentId);
    if (s) {
      title = s.name;
      sub = 'Nghề Phụ · Job Lv.1–100';
      body = (
        <div className="space-y-3">
          {sectionBox('Vòng Lặp Thao Tác', <p>{s.loop}</p>)}
          {sectionBox(
            'Lợi Ích & Kinh Tế',
            <>
              <p>{s.bonus}</p>
              <p className="text-xs italic mt-1" style={{ color: 'var(--text-muted)' }}>
                Kiêm nhiệm: tối đa 3 nghề. Thuần Sản Xuất: vô hạn nghề, chế tức thời giữa trận, phạt -70％ vũ khí trực tiếp (bom miễn 100％).
              </p>
            </>,
          )}
        </div>
      );
    }
  } else if (target.col === 'hiddenSkills') {
    const h = byId(HIDDEN_SKILLS, currentId);
    if (h) {
      title = h.name;
      sub = `Nhánh Kỹ Năng Ẩn · ${h.tag}`;
      body = (
        <div className="space-y-3">
          {sectionBox('Kỹ Năng Tiêu Biểu', <p className="font-semibold">{h.skills}</p>)}
          {sectionBox('Điều Kiện Hành Vi', <p>{h.trigger}</p>)}
          {sectionBox('Cân Bằng', <p>{h.balance}</p>)}
        </div>
      );
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3.5 bg-slate-950/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="w-full max-w-[780px] max-h-[90vh] rounded-2xl border overflow-hidden flex flex-col shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-solid)',
          color: 'var(--text)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <div
          className="px-5 py-4 border-b flex items-start justify-between gap-3"
          style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
        >
          <div className="min-w-0">
            {canGoBack && (
              <button
                type="button"
                onClick={onGoBack}
                className="mb-1.5 inline-flex items-center gap-1 text-xs font-semibold cursor-pointer hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                <CornerUpLeft className="w-3.5 h-3.5" /> Quay lại mục trước
              </button>
            )}
            <h2 id="modal-title" className="text-lg font-extrabold leading-snug">
              {title}
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {sub}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ"
            className="w-8 h-8 rounded-full flex items-center justify-center border cursor-pointer shrink-0 transition-colors"
            style={{
              backgroundColor: 'var(--bg-solid)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text)',
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex-1">{body}</div>

        <div
          className="px-4 py-3 border-t flex items-center justify-between gap-3"
          style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
        >
          <button
            type="button"
            onClick={() => onStep(-1)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            style={{ border: '1px solid var(--border-strong)', color: 'var(--text)' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Trước
          </button>
          <span className="text-xs font-mono-data" style={{ color: 'var(--text-muted)' }}>
            {target.idx + 1} / {target.ids.length}
          </span>
          <button
            type="button"
            onClick={() => onStep(1)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #0284c7, #4f46e5)' }}
          >
            Tiếp <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
