import React, { useEffect, useState } from 'react';
import { Copy, Download, Save, Upload, RotateCcw, BookOpen } from 'lucide-react';
import { BUILDER_DEFAULTS, BUILDER_PRESETS } from '../data/nwoDb';
import type { BuilderState, VaultEntry } from '../types/nwo';
import { copyToClipboard, downloadTextFile, safeStore } from '../utils/storage';
import { SectionHeader } from './UiAtoms';

interface ProfileVaultViewProps {
  onToast: (msg: string) => void;
}

const DEFAULT_VAULT: VaultEntry[] = [
  {
    id: 1,
    title: 'Mẫu Mở Màn · Mưa Shibuya & Nắng Tầng 1',
    cat: '📖 Chương truyện',
    date: new Date().toLocaleDateString('vi-VN'),
    content:
      'Cơn mưa phùn ngoài kính tàu điện Shibuya hắt ánh đèn xanh xuống mặt nhựa đường ướt lạnh. Trong căn phòng trọ nhỏ, quạt tản nhiệt mũ lặn sâu bắt đầu chạy đều.\n\nKhoảnh khắc kế tiếp, nền đá lát gỗ sồi của Thị Trấn Khởi Đầu mở ra dưới nắng chiều trong vắt. Mùi bánh tart dâu từ Cafe Radish quyện mùi than hồng lò rèn, tiếng đàn hạc ngân lên cạnh đài phun nước nơi vài tốp tân thủ đang xem bảng ủy thác đầu tiên.',
  },
];

function formatProfileOutput(b: BuilderState): string {
  const v = (s: string) => s.trim() || '[Random]';
  const ageNum = Number(b.age);
  const ageSuffix = ageNum && ageNum < 18 ? ' (Khóa cứng 100％ SFW)' : '';
  return `🍬 HỒ SƠ NHÂN VẬT · BOFURI: NEWWORLD ONLINE & TOKYO
1. Chế độ nhập vai: ${v(b.mode)}
2. Mốc thời gian khởi đầu: ${v(b.gate)}
3. Họ tên thật & Tên Avatar: ${v(b.name)}
4. Tuổi đời thực: ${v(b.age)}${ageSuffix}
5. Giới tính & Khóa xưng hô: ${v(b.pronoun)}
6. Ngoại hình thực tế (BODY-TRACE): ${v(b.look)}
7. Tầng lớp Tokyo & Mục tiêu NWO: ${v(b.life)}
8. Nghề Chính: ${v(b.main)}
9. Nghề Phụ: ${v(b.sub)}
10. Định hướng Chỉ số & Kỹ năng IRL: ${v(b.stats)}
[📢 CÔNG KHAI]: ${v(b.pub)}
[🔒 TUYỆT MẬT]: ${v(b.sec)}
11. Điểm rơi mở màn: ${v(b.spawn)}
12. Độ khó: ${v(b.diff)}
13. Ranh giới an toàn & Hồ sơ 18+: ${v(b.nsfw)}`;
}

export const ProfileVaultView: React.FC<ProfileVaultViewProps> = ({ onToast }) => {
  const [builder, setBuilder] = useState<BuilderState>(() => {
    try {
      const saved = JSON.parse(safeStore.get('nwo_builder_v4', 'null'));
      if (saved && typeof saved === 'object') {
        return { ...BUILDER_DEFAULTS, ...saved };
      }
    } catch {
      // Ignore corrupt draft
    }
    return BUILDER_DEFAULTS;
  });

  const [vault, setVault] = useState<VaultEntry[]>(() => {
    try {
      const parsed = JSON.parse(safeStore.get('nwo_vault_v4', '[]'));
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch {
      // Fallback
    }
    return DEFAULT_VAULT;
  });

  const [activeVaultId, setActiveVaultId] = useState<number | null>(() => vault[0]?.id ?? null);
  const [newTitle, setNewTitle] = useState('');
  const [newCat, setNewCat] = useState('📖 Chương truyện');
  const [newContent, setNewContent] = useState('');
  const [delPendingId, setDelPendingId] = useState<number | null>(null);
  const [readerSerif, setReaderSerif] = useState(false);
  const [readerSize, setReaderSize] = useState(14.5);

  useEffect(() => {
    safeStore.set('nwo_builder_v4', JSON.stringify(builder));
  }, [builder]);

  useEffect(() => {
    safeStore.set('nwo_vault_v4', JSON.stringify(vault));
  }, [vault]);

  useEffect(() => {
    if (delPendingId === null) return;
    const timer = window.setTimeout(() => setDelPendingId(null), 3000);
    return () => window.clearTimeout(timer);
  }, [delPendingId]);

  const formattedProfile = formatProfileOutput(builder);
  const activeEntry = vault.find((x) => x.id === activeVaultId) ?? null;

  const updateField = <K extends keyof BuilderState>(key: K, val: BuilderState[K]) => {
    setBuilder((prev) => ({ ...prev, [key]: val }));
  };

  const applyPreset = (key: 'ren' | 'mei' | 'akira') => {
    setBuilder(BUILDER_PRESETS[key]);
    onToast(`Đã nạp mẫu ${BUILDER_PRESETS[key].name.split('/')[0].trim()}`);
  };

  const addVaultRecord = (title: string, cat: string, content: string) => {
    const rec: VaultEntry = {
      id: Date.now(),
      title,
      cat,
      date: new Date().toLocaleDateString('vi-VN'),
      content,
    };
    setVault((prev) => [rec, ...prev]);
    setActiveVaultId(rec.id);
    onToast('Đã lưu vào kho!');
  };

  const handleAddEntry = () => {
    const trimmed = newContent.trim();
    if (!trimmed) {
      onToast('Hãy dán nội dung trước!');
      return;
    }
    addVaultRecord(newTitle.trim() || 'Mục chưa đặt tên', newCat, trimmed);
    setNewTitle('');
    setNewContent('');
  };

  const handleDeleteEntry = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (delPendingId !== id) {
      setDelPendingId(id);
      return;
    }
    setDelPendingId(null);
    setVault((prev) => prev.filter((item) => item.id !== id));
    if (activeVaultId === id) setActiveVaultId(null);
    onToast('Đã xóa mục khỏi kho!');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed)) {
          setVault(parsed);
          setActiveVaultId(parsed[0]?.id ?? null);
          onToast('Đã nhập backup thành công!');
        } else {
          onToast('File JSON không đúng định dạng danh sách.');
        }
      } catch {
        onToast('File JSON bị lỗi cú pháp.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const inputStyle: React.CSSProperties = {
    backgroundColor: 'var(--bg-solid)',
    color: 'var(--text)',
    border: '1px solid var(--border-strong)',
  };

  return (
    <section aria-label="Tạo hồ sơ và kho đọc cá nhân">
      <SectionHeader
        title="Trình Tạo Hồ Sơ 13 Mục & Kho Đọc Truyện Cá Nhân"
        meta="Tự lưu cục bộ trong trình duyệt · Hỗ trợ xuất .txt và backup .json"
      />

      <div className="flex flex-wrap gap-2 mb-4">
        <button
          type="button"
          onClick={() => applyPreset('ren')}
          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
          style={{ backgroundColor: 'var(--bg-elev)', border: '1px solid var(--border-strong)' }}
        >
          Mẫu 1: Takahashi Ren
        </button>
        <button
          type="button"
          onClick={() => applyPreset('mei')}
          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
          style={{ backgroundColor: 'var(--bg-elev)', border: '1px solid var(--border-strong)' }}
        >
          Mẫu 2: Kuroda Mei
        </button>
        <button
          type="button"
          onClick={() => applyPreset('akira')}
          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
          style={{ backgroundColor: 'var(--bg-elev)', border: '1px solid var(--border-strong)' }}
        >
          Mẫu 3: Hoshino Akira
        </button>
        <button
          type="button"
          onClick={() => {
            setBuilder(BUILDER_DEFAULTS);
            onToast('Đã đặt lại biểu mẫu về [Random]');
          }}
          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          style={{ backgroundColor: 'var(--bg-soft)', border: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Xóa trống / [Random]
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="surface-card rounded-2xl p-5 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="block text-xs font-semibold mb-1">1. Chế độ nhập vai</span>
              <select
                value={builder.mode}
                onChange={(e) => updateField('mode', e.target.value)}
                className="w-full rounded-lg px-2.5 py-2 text-xs outline-none"
                style={inputStyle}
              >
                <option value="[1] Original Player">[1] Original Player</option>
                <option value="[2] Self-Insert">[2] Self-Insert</option>
                <option value="[3] Nhập vai Nhân vật Canon">[3] Nhập vai Canon</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-xs font-semibold mb-1">2. Mốc thời gian khởi đầu</span>
              <select
                value={builder.gate}
                onChange={(e) => updateField('gate', e.target.value)}
                className="w-full rounded-lg px-2.5 py-2 text-xs outline-none"
                style={inputStyle}
              >
                <option value="G0-A (Day 001 sáng khai mở)">G0-A · Day 001</option>
                <option value="G0-B (Song song Tập 1)">G0-B · Tập 1</option>
                <option value="G1 (Sau Event 1)">G1</option>
                <option value="G2 (Tầng 2 & Event 2)">G2</option>
                <option value="G3 (Lập Guild & Event 3)">G3</option>
                <option value="G4 (Tầng 3 & Event 4)">G4</option>
                <option value="G5 (Tầng 4-5)">G5</option>
                <option value="G6 (Tầng 6-7)">G6</option>
                <option value="G7 (Event 7-8)">G7</option>
                <option value="G8 (Tầng 8)">G8</option>
                <option value="G9 (Tầng 9)">G9</option>
                <option value="G10 (Tầng 10+)">G10</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-xs font-semibold mb-1">3. Họ tên thật &amp; Tên Avatar</span>
              <input
                value={builder.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="VD: Sato Haru / Haru"
                className="w-full rounded-lg px-2.5 py-2 text-xs outline-none"
                style={inputStyle}
              />
            </label>

            <label className="block">
              <span className="block text-xs font-semibold mb-1">4. Tuổi đời thực</span>
              <input
                type="number"
                min={12}
                max={90}
                value={builder.age}
                onChange={(e) => updateField('age', e.target.value)}
                placeholder="22"
                className="w-full rounded-lg px-2.5 py-2 text-xs font-mono-data outline-none"
                style={inputStyle}
              />
            </label>

            <label className="block">
              <span className="block text-xs font-semibold mb-1">5. Giới tính &amp; Khóa xưng hô</span>
              <input
                value={builder.pronoun}
                onChange={(e) => updateField('pronoun', e.target.value)}
                placeholder="Nữ · tôi - cậu/anh"
                className="w-full rounded-lg px-2.5 py-2 text-xs outline-none"
                style={inputStyle}
              />
            </label>

            <label className="block">
              <span className="block text-xs font-semibold mb-1">12. Độ khó</span>
              <select
                value={builder.diff}
                onChange={(e) => updateField('diff', e.target.value)}
                className="w-full rounded-lg px-2.5 py-2 text-xs outline-none"
                style={inputStyle}
              >
                <option value="[A] STORY (~40％ đau)">A · STORY</option>
                <option value="[B] BALANCED (~65％ đau)">B · BALANCED</option>
                <option value="[C] GRIT (~75％ đau)">C · GRIT</option>
                <option value="[D] BRUTAL (85-100％ đau)">D · BRUTAL</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-xs font-semibold mb-1">8. Nghề Chính</span>
              <input
                value={builder.main}
                onChange={(e) => updateField('main', e.target.value)}
                placeholder="VD: Đại Thuẫn / Thuần Sản Xuất"
                className="w-full rounded-lg px-2.5 py-2 text-xs outline-none"
                style={inputStyle}
              />
            </label>

            <label className="block">
              <span className="block text-xs font-semibold mb-1">9. Nghề Phụ</span>
              <input
                value={builder.sub}
                onChange={(e) => updateField('sub', e.target.value)}
                placeholder="VD: Đầu Bếp + Ngư Phủ"
                className="w-full rounded-lg px-2.5 py-2 text-xs outline-none"
                style={inputStyle}
              />
            </label>
          </div>

          <label className="block">
            <span className="block text-xs font-semibold mb-1">6. Ngoại hình thực tế (BODY-TRACE)</span>
            <textarea
              rows={2}
              value={builder.look}
              onChange={(e) => updateField('look', e.target.value)}
              className="w-full rounded-lg px-2.5 py-2 text-xs outline-none resize-y"
              style={inputStyle}
            />
          </label>

          <label className="block">
            <span className="block text-xs font-semibold mb-1">7. Tầng lớp Tokyo (S1–S6) &amp; Mục tiêu NWO</span>
            <textarea
              rows={2}
              value={builder.life}
              onChange={(e) => updateField('life', e.target.value)}
              className="w-full rounded-lg px-2.5 py-2 text-xs outline-none resize-y"
              style={inputStyle}
            />
          </label>

          <label className="block">
            <span className="block text-xs font-semibold mb-1">10. Định hướng 8 Chỉ số &amp; Kỹ năng Đời thực</span>
            <input
              value={builder.stats}
              onChange={(e) => updateField('stats', e.target.value)}
              className="w-full rounded-lg px-2.5 py-2 text-xs outline-none"
              style={inputStyle}
            />
          </label>

          <label className="block">
            <span className="block text-xs font-semibold mb-1">Dữ liệu CÔNG KHAI</span>
            <textarea
              rows={2}
              value={builder.pub}
              onChange={(e) => updateField('pub', e.target.value)}
              className="w-full rounded-lg px-2.5 py-2 text-xs outline-none resize-y"
              style={inputStyle}
            />
          </label>

          <label className="block">
            <span className="block text-xs font-semibold mb-1">Dữ liệu TUYỆT MẬT</span>
            <textarea
              rows={2}
              value={builder.sec}
              onChange={(e) => updateField('sec', e.target.value)}
              className="w-full rounded-lg px-2.5 py-2 text-xs outline-none resize-y"
              style={inputStyle}
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="block text-xs font-semibold mb-1">11. Điểm rơi mở màn</span>
              <input
                value={builder.spawn}
                onChange={(e) => updateField('spawn', e.target.value)}
                placeholder="Quảng trường T1 / [Random]"
                className="w-full rounded-lg px-2.5 py-2 text-xs outline-none"
                style={inputStyle}
              />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold mb-1">13. Chế độ 18+ &amp; Hard Limits</span>
              <input
                value={builder.nsfw}
                onChange={(e) => updateField('nsfw', e.target.value)}
                placeholder="SFW / 18+ | BG/BL/GL"
                className="w-full rounded-lg px-2.5 py-2 text-xs outline-none"
                style={inputStyle}
              />
            </label>
          </div>
        </div>

        <div className="surface-card rounded-2xl p-5 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h3 className="text-[15px] font-bold">Bản Xuất Chuẩn (Copy Dán Vào Game)</h3>
            <button
              type="button"
              onClick={() =>
                copyToClipboard(
                  formattedProfile,
                  () => onToast('Đã copy hồ sơ!'),
                  () => onToast('Hãy chọn và copy thủ công nhé.'),
                )
              }
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              style={{ background: 'linear-gradient(135deg, #0284c7, #4f46e5)' }}
            >
              <Copy className="w-3.5 h-3.5" /> Copy
            </button>
          </div>

          <pre
            className="flex-1 rounded-xl p-3.5 font-mono-data text-xs leading-relaxed whitespace-pre-wrap break-words overflow-y-auto max-h-[420px] border"
            style={{
              backgroundColor: 'var(--term-bg)',
              color: '#e2e8f0',
              borderColor: 'rgba(56, 189, 248, 0.28)',
            }}
          >
            {formattedProfile}
          </pre>

          <div className="flex flex-wrap gap-2 mt-3.5">
            <button
              type="button"
              onClick={() =>
                addVaultRecord(
                  `Hồ sơ: ${builder.name.trim() || '[Random]'}`,
                  '👤 Hồ sơ NPC/User',
                  formattedProfile,
                )
              }
              className="px-3.5 py-2 rounded-lg text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              style={{ background: 'linear-gradient(135deg, #e11d48, #9333ea)' }}
            >
              <Save className="w-3.5 h-3.5" /> Lưu vào Kho Đọc
            </button>
            <button
              type="button"
              onClick={() => {
                downloadTextFile('ho_so_nwo.txt', formattedProfile);
                onToast('Đã tải file ho_so_nwo.txt');
              }}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'transparent',
                color: 'var(--text)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <Download className="w-3.5 h-3.5" /> Tải .txt
            </button>
          </div>
        </div>
      </div>

      <SectionHeader
        title="Kho Lưu Truyện & Bản Lưu 69 Lượt"
        meta={`${vault.length} mục đã lưu`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="surface-card rounded-2xl p-5 space-y-3">
          <h3 className="text-[15px] font-bold">Thêm Chương / Patch_1..4</h3>
          <label className="block">
            <span className="block text-xs font-semibold mb-1">Tiêu đề</span>
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="VD: Patch_1 Lượt 69"
              className="w-full rounded-lg px-2.5 py-2 text-xs outline-none"
              style={inputStyle}
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-end">
            <label className="block">
              <span className="block text-xs font-semibold mb-1">Phân loại</span>
              <select
                value={newCat}
                onChange={(e) => setNewCat(e.target.value)}
                className="w-full rounded-lg px-2.5 py-2 text-xs outline-none"
                style={inputStyle}
              >
                <option>📖 Chương truyện</option>
                <option>💾 Bản lưu 69T</option>
                <option>👤 Hồ sơ NPC/User</option>
                <option>📝 Ghi chú</option>
              </select>
            </label>
            <button
              type="button"
              onClick={handleAddEntry}
              className="w-full py-2 px-3 rounded-lg text-xs font-semibold text-white cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #0284c7, #4f46e5)' }}
            >
              Lưu vào kho
            </button>
          </div>

          <label className="block">
            <span className="block text-xs font-semibold mb-1">Nội dung</span>
            <textarea
              rows={4}
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              className="w-full rounded-lg px-2.5 py-2 text-xs outline-none resize-y"
              style={inputStyle}
            />
          </label>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                downloadTextFile('nwo_portal_backup.json', JSON.stringify(vault, null, 2));
                onToast('Đã xuất file nwo_portal_backup.json!');
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              style={{ border: '1px solid var(--border-strong)', color: 'var(--text)' }}
            >
              <Download className="w-3.5 h-3.5" /> Backup .json
            </button>
            <label
              className="px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              style={{ border: '1px solid var(--border-strong)', color: 'var(--text)' }}
            >
              <Upload className="w-3.5 h-3.5" /> Nhập .json
              <input type="file" accept=".json" className="hidden" onChange={handleImportJson} />
            </label>
          </div>

          <div className="pt-2 space-y-2 max-h-[260px] overflow-y-auto">
            {vault.length > 0 ? (
              vault.map((item) => {
                const isSelected = item.id === activeVaultId;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveVaultId(item.id)}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer transition-colors"
                    style={{
                      backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-soft)',
                      borderColor: isSelected ? 'var(--accent)' : 'var(--border)',
                    }}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate" style={{ color: 'var(--text)' }}>
                        {item.title}
                      </div>
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        {item.cat} · {item.date}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteEntry(item.id, e)}
                      className="px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer shrink-0"
                      style={{
                        backgroundColor: 'rgba(220, 38, 38, 0.12)',
                        color: 'var(--danger)',
                        border: '1px solid var(--danger)',
                      }}
                    >
                      {delPendingId === item.id ? 'Chắc chắn?' : 'Xóa'}
                    </button>
                  </div>
                );
              })
            ) : (
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Kho trống. Hãy lưu hồ sơ hoặc dán chương truyện mới ở trên.
              </p>
            )}
          </div>
        </div>

        <div className="surface-card rounded-2xl p-5 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-[15px] font-bold inline-flex items-center gap-1.5 min-w-0">
              <BookOpen className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <span className="truncate">{activeEntry ? activeEntry.title : 'Trình Đọc Cá Nhân'}</span>
            </h3>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setReaderSerif((v) => !v)}
                className="px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer"
                style={{ border: '1px solid var(--border-strong)' }}
                title="Đổi phông chữ Serif / Sans"
              >
                Aa
              </button>
              <button
                type="button"
                onClick={() => setReaderSize((s) => Math.max(12, s - 1))}
                className="px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer"
                style={{ border: '1px solid var(--border-strong)' }}
                title="Giảm cỡ chữ"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setReaderSize((s) => Math.min(22, s + 1))}
                className="px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer"
                style={{ border: '1px solid var(--border-strong)' }}
                title="Tăng cỡ chữ"
              >
                A+
              </button>
              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    activeEntry?.content ?? '',
                    () => onToast('Đã copy nội dung đang đọc!'),
                  )
                }
                disabled={!activeEntry}
                className="px-3 py-1 rounded-md text-xs font-semibold text-white cursor-pointer disabled:opacity-40"
                style={{ background: 'linear-gradient(135deg, #0284c7, #4f46e5)' }}
              >
                Copy
              </button>
            </div>
          </div>

          <div
            className={`flex-1 rounded-xl p-4 border whitespace-pre-wrap leading-relaxed overflow-y-auto min-h-[260px] max-h-[520px] ${
              readerSerif ? 'font-display' : ''
            }`}
            style={{
              backgroundColor: 'var(--bg-solid)',
              borderColor: 'var(--border-strong)',
              fontSize: `${readerSize}px`,
              lineHeight: 1.8,
            }}
          >
            {activeEntry ? activeEntry.content : 'Chọn một mục bên trái để đọc.'}
          </div>
        </div>
      </div>
    </section>
  );
};
