import React, { useEffect, useRef, useState } from 'react';
import { Trash2, Send } from 'lucide-react';
import { CONSOLE_OUTPUTS, NWO_DB, type ConsoleCommandOutput } from '../data/nwoDb';
import { matchesSearch } from '../utils/storage';
import { EmptySearchState, SectionHeader, SegmentedTabs } from './UiAtoms';

interface SystemsViewProps {
  searchTerm: string;
  onClearSearch: () => void;
}

interface TermEntry {
  id: number;
  kind: 'user' | 'system';
  text?: string;
  output?: ConsoleCommandOutput;
}

const QUICK_COMMANDS = [
  '/inv',
  '/map',
  '/dev Kuromu',
  '/lens',
  '/spark',
  '/lulu',
  '/check',
  '/prism',
  '/prism pk',
  '/prism life',
  '/prism r18',
];

const INITIAL_ENTRIES: TermEntry[] = [
  {
    id: 1,
    kind: 'system',
    output: {
      tag: 'SYSTEM READY',
      tagTone: 'exp',
      lines: [
        'Bấm nút lệnh bên trên hoặc gõ trực tiếp (hoặc viết bình luận thử vào kênh /prism bằng cách gõ post: nội dung).',
      ],
    },
  },
];

export const SystemsView: React.FC<SystemsViewProps> = ({ searchTerm, onClearSearch }) => {
  const [subTab, setSubTab] = useState<'prism' | 'combat' | 'econ'>('prism');

  // Console state
  const [entries, setEntries] = useState<TermEntry[]>(INITIAL_ENTRIES);
  const [cmdInput, setCmdInput] = useState('');
  const termEndRef = useRef<HTMLDivElement>(null);

  // Damage calculator state
  const [calcType, setCalcType] = useState<'1' | '2' | '4' | '5'>('1');
  const [calcAtk, setCalcAtk] = useState(180);
  const [calcMult, setCalcMult] = useState(1.5);
  const [calcVit, setCalcVit] = useState(220);
  const [calcIntDef, setCalcIntDef] = useState(20);
  const [calcPierce, setCalcPierce] = useState(50);
  const [calcDiff, setCalcDiff] = useState(65);
  const [calcBomb, setCalcBomb] = useState<'0' | '1'>('0');

  useEffect(() => {
    if (subTab === 'prism') {
      termEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [entries, subTab]);

  const runCommand = (raw: string) => {
    const c = raw.trim();
    if (!c) return;
    const now = Date.now() + Math.random();
    const userEntry: TermEntry = { id: now, kind: 'user', text: c };

    const matchedKey = Object.keys(CONSOLE_OUTPUTS).find(
      (k) => k.toLowerCase() === c.toLowerCase(),
    );

    let output: ConsoleCommandOutput;
    if (c.toLowerCase().startsWith('post:')) {
      const content = c.slice(5).trim() || '(trống)';
      output = {
        tag: 'BÀI ĐĂNG MỚI · /prism',
        tagTone: 'orig',
        lines: [
          `#Bạn: ${content}`,
          '↳ #CựuBinh_99: Đọc kỹ bảng chỉ số trước khi ra cổng Đông nhé tân thủ!',
        ],
      };
    } else if (matchedKey) {
      output = CONSOLE_OUTPUTS[matchedKey];
    } else if (c.toLowerCase().startsWith('/dev')) {
      output = {
        tag: 'CMD-FOG-GATE',
        tagTone: 'orig',
        lines: ['🔒 Ngăn niêm phong: Thử /dev Kuromu để xem mẫu!'],
      };
    } else if (c.toLowerCase().startsWith('/prism')) {
      output = CONSOLE_OUTPUTS['/prism'];
    } else {
      output = {
        tag: 'LULU CONSOLE',
        tagTone: 'warn',
        lines: [
          'Thử: /inv, /map, /dev Kuromu, /lens, /spark, /lulu, /check, /prism pk, hoặc post: nội dung.',
        ],
      };
    }

    setEntries((prev) => [...prev, userEntry, { id: now + 1, kind: 'system', output }]);
  };

  const handleSubmitCmd = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(cmdInput);
    setCmdInput('');
  };

  // Damage math
  const rawPower = (Number(calcAtk) || 0) * (Number(calcMult) || 1);
  const vitVal = Number(calcVit) || 0;
  const intDefVal = Number(calcIntDef) || 0;
  const pierceRatio = Math.max(0, Math.min(1, (Number(calcPierce) || 50) / 100));

  let finalDmg = 0;
  let dmgNote = '';
  if (calcType === '1') {
    finalDmg = Math.max(0, rawPower - vitVal);
    dmgNote = 'Vật lý chuẩn';
  } else if (calcType === '2') {
    finalDmg = Math.max(0, rawPower - (vitVal * 0.7 + intDefVal * 0.3)) * (calcBomb === '1' ? 0.5 : 1);
    dmgNote = calcBomb === '1' ? 'Phép/Nổ (-50％ Bomb Eater)' : 'Phép/Nổ';
  } else if (calcType === '4') {
    finalDmg = Math.max(0, rawPower - vitVal * (1 - pierceRatio));
    dmgNote = `Xuyên ${Math.round(pierceRatio * 100)}％ VIT`;
  } else {
    finalDmg = Math.max(0, rawPower);
    dmgNote = 'True Damage (bỏ qua 100％ VIT)';
  }
  finalDmg = Math.round(finalDmg);

  const filteredEcon = NWO_DB.econRows.filter((row) => matchesSearch(searchTerm, row));

  const toneColor = (tone: ConsoleCommandOutput['tagTone']) => {
    switch (tone) {
      case 'canon':
        return '#38bdf8';
      case 'exp':
        return '#2dd4bf';
      case 'orig':
        return '#c084fc';
      case 'sfw':
        return '#4ade80';
      case 'warn':
        return '#fbbf24';
      case 'red':
        return '#f87171';
      case 'adult':
        return '#f472b6';
    }
  };

  return (
    <section aria-label="Kinh tế, /prism và Chiến đấu">
      <SectionHeader
        title="Kinh Tế Song Tệ, Mạng Xã Hội /prism & Mô Phỏng Chiến Đấu"
        meta="0 Δt (trừ /spark) · Công thức 5 bậc · Tách song tệ ¥ / G"
      />

      <SegmentedTabs
        active={subTab}
        onChange={setSubTab}
        items={[
          { id: 'prism', label: 'Mạng Xã Hội /prism & Console' },
          { id: 'combat', label: 'Máy Tính Sát Thương & Logs' },
          { id: 'econ', label: 'Kinh Tế Song Tệ & Cửa Hàng' },
        ]}
      />

      {subTab === 'prism' && (
        <div>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-mono-data font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--bg-elev)',
                  color: 'var(--text)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                {cmd}
              </button>
            ))}
            <button
              type="button"
              onClick={() =>
                setEntries([
                  {
                    id: Date.now(),
                    kind: 'system',
                    output: {
                      tag: 'READY',
                      tagTone: 'exp',
                      lines: ['Đã làm sạch terminal.'],
                    },
                  },
                ])
              }
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1 whitespace-nowrap shrink-0"
              style={{
                backgroundColor: 'var(--bg-soft)',
                color: 'var(--danger)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <Trash2 className="w-3.5 h-3.5" /> Xóa
            </button>
          </div>

          <div
            className="rounded-2xl overflow-hidden border"
            style={{
              backgroundColor: 'var(--term-bg)',
              color: 'var(--term-text)',
              borderColor: 'rgba(56, 189, 248, 0.3)',
              boxShadow: 'var(--shadow)',
            }}
          >
            <div
              className="px-4 py-2.5 border-b flex items-center justify-between text-xs font-mono-data"
              style={{
                backgroundColor: 'rgba(255,255,255,0.04)',
                borderColor: 'rgba(255,255,255,0.1)',
                color: '#93c5fd',
              }}
            >
              <span>LULU CONSOLE · 7 LỆNH PHẲNG &amp; /prism</span>
              <span className="opacity-75">0 Δt (trừ /spark)</span>
            </div>

            <div className="p-4 min-h-[260px] max-h-[410px] overflow-y-auto space-y-2.5 text-[13px] leading-relaxed">
              {entries.map((entry) =>
                entry.kind === 'user' ? (
                  <div
                    key={entry.id}
                    className="px-3 py-1.5 rounded-lg font-mono-data text-xs"
                    style={{
                      backgroundColor: 'rgba(244, 114, 182, 0.12)',
                      color: '#fbcfe8',
                      border: '1px solid rgba(244, 114, 182, 0.24)',
                    }}
                  >
                    &gt; {entry.text}
                  </div>
                ) : (
                  <div
                    key={entry.id}
                    className="p-3 rounded-lg"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                  >
                    {entry.output && (
                      <>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-data font-bold mb-1.5">
                          <span style={{ color: toneColor(entry.output.tagTone) }}>
                            {entry.output.tag}
                          </span>
                          {entry.output.subTag && (
                            <>
                              <span className="opacity-40">·</span>
                              <span className="text-slate-300">{entry.output.subTag}</span>
                            </>
                          )}
                        </div>
                        <div className="space-y-1 text-slate-100">
                          {entry.output.lines.map((line, i) => (
                            <p key={i}>{line}</p>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                ),
              )}
              <div ref={termEndRef} />
            </div>

            <form
              onSubmit={handleSubmitCmd}
              className="flex gap-2 p-3 border-t"
              style={{
                borderColor: 'rgba(255,255,255,0.1)',
                backgroundColor: 'rgba(0,0,0,0.22)',
              }}
            >
              <input
                type="text"
                value={cmdInput}
                onChange={(e) => setCmdInput(e.target.value)}
                placeholder="Gõ /inv, /prism life, hoặc post: Tân thủ tìm party Rừng Thì Thầm..."
                className="flex-1 rounded-lg px-3 py-2 text-xs font-mono-data text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-sky-400"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.16)',
                }}
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                style={{ background: 'linear-gradient(135deg, #0284c7, #4f46e5)' }}
              >
                <Send className="w-3.5 h-3.5" /> Chạy
              </button>
            </form>
          </div>
        </div>
      )}

      {subTab === 'combat' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="surface-card rounded-2xl p-5">
            <h3 className="text-[15.5px] font-bold mb-3">Máy Tính Sát Thương 5 Bậc &amp; Đau VR</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block">
                <span className="block text-xs font-semibold mb-1">Loại Sát Thương</span>
                <select
                  value={calcType}
                  onChange={(e) => setCalcType(e.target.value as '1' | '2' | '4' | '5')}
                  className="w-full rounded-lg px-2.5 py-2 text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--bg-solid)',
                    color: 'var(--text)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <option value="1">Loại 1 · Vật lý chuẩn</option>
                  <option value="2">Loại 2 · Phép / Nổ</option>
                  <option value="4">Loại 4 · Xuyên Giáp (30–80％)</option>
                  <option value="5">Loại 5 · True Damage (100％ xuyên)</option>
                </select>
              </label>

              <label className="block">
                <span className="block text-xs font-semibold mb-1">Công (STR / INT)</span>
                <input
                  type="number"
                  min={1}
                  value={calcAtk}
                  onChange={(e) => setCalcAtk(Number(e.target.value))}
                  className="w-full rounded-lg px-2.5 py-2 text-xs font-mono-data outline-none"
                  style={{
                    backgroundColor: 'var(--bg-solid)',
                    color: 'var(--text)',
                    border: '1px solid var(--border-strong)',
                  }}
                />
              </label>

              <label className="block">
                <span className="block text-xs font-semibold mb-1">Hệ số Kỹ năng</span>
                <input
                  type="number"
                  step={0.1}
                  min={0.1}
                  value={calcMult}
                  onChange={(e) => setCalcMult(Number(e.target.value))}
                  className="w-full rounded-lg px-2.5 py-2 text-xs font-mono-data outline-none"
                  style={{
                    backgroundColor: 'var(--bg-solid)',
                    color: 'var(--text)',
                    border: '1px solid var(--border-strong)',
                  }}
                />
              </label>

              <label className="block">
                <span className="block text-xs font-semibold mb-1">VIT mục tiêu</span>
                <input
                  type="number"
                  min={0}
                  value={calcVit}
                  onChange={(e) => setCalcVit(Number(e.target.value))}
                  className="w-full rounded-lg px-2.5 py-2 text-xs font-mono-data outline-none"
                  style={{
                    backgroundColor: 'var(--bg-solid)',
                    color: 'var(--text)',
                    border: '1px solid var(--border-strong)',
                  }}
                />
              </label>

              <label className="block">
                <span className="block text-xs font-semibold mb-1">INT mục tiêu</span>
                <input
                  type="number"
                  min={0}
                  value={calcIntDef}
                  onChange={(e) => setCalcIntDef(Number(e.target.value))}
                  className="w-full rounded-lg px-2.5 py-2 text-xs font-mono-data outline-none"
                  style={{
                    backgroundColor: 'var(--bg-solid)',
                    color: 'var(--text)',
                    border: '1px solid var(--border-strong)',
                  }}
                />
              </label>

              <label className="block">
                <span className="block text-xs font-semibold mb-1">％ Xuyên Giáp</span>
                <input
                  type="number"
                  min={30}
                  max={80}
                  value={calcPierce}
                  onChange={(e) => setCalcPierce(Number(e.target.value))}
                  className="w-full rounded-lg px-2.5 py-2 text-xs font-mono-data outline-none"
                  style={{
                    backgroundColor: 'var(--bg-solid)',
                    color: 'var(--text)',
                    border: '1px solid var(--border-strong)',
                  }}
                />
              </label>

              <label className="block">
                <span className="block text-xs font-semibold mb-1">Độ khó (Đau VR)</span>
                <select
                  value={calcDiff}
                  onChange={(e) => setCalcDiff(Number(e.target.value))}
                  className="w-full rounded-lg px-2.5 py-2 text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--bg-solid)',
                    color: 'var(--text)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <option value={40}>A (~40％)</option>
                  <option value={65}>B (~65％)</option>
                  <option value={75}>C (~75％)</option>
                  <option value={95}>D (85–100％)</option>
                </select>
              </label>

              <label className="block">
                <span className="block text-xs font-semibold mb-1">Bomb Eater (-50％ nổ)</span>
                <select
                  value={calcBomb}
                  onChange={(e) => setCalcBomb(e.target.value as '0' | '1')}
                  className="w-full rounded-lg px-2.5 py-2 text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--bg-solid)',
                    color: 'var(--text)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <option value="0">Không</option>
                  <option value="1">Có</option>
                </select>
              </label>
            </div>

            <div
              className="mt-4 p-3.5 rounded-xl font-mono-data text-xs leading-relaxed border"
              style={{
                backgroundColor: 'var(--term-bg)',
                color: 'var(--term-text)',
                borderColor: 'rgba(56, 189, 248, 0.28)',
              }}
            >
              <div>
                &gt; Sát thương cuối:{' '}
                <strong
                  className="text-base"
                  style={{ color: finalDmg > 0 ? '#fb7185' : '#4ade80' }}
                >
                  {finalDmg} HP
                </strong>{' '}
                | {dmgNote}
              </div>
              <div className="mt-1">
                &gt; Cảm giác VR:{' '}
                <strong className="text-white">
                  {finalDmg === 0 ? '0％ đau (tóe lửa!)' : `~${calcDiff}％ ngưỡng đau thực`}
                </strong>
              </div>
            </div>
          </div>

          <div className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-[15.5px] font-bold">Combat Logs &amp; Sát Nghiệp PK</h3>
                <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                  Sample Logs
                </span>
              </div>
              <ul className="space-y-2.5 text-[13px] leading-relaxed pl-4 list-disc" style={{ color: 'var(--text-muted)' }}>
                <li>
                  <strong style={{ color: 'var(--text)' }}>[Log #01 · Pure VIT vs Thỏ Sừng]:</strong>{' '}
                  <code className="font-mono-data text-xs">STR 18 - VIT 150 &lt;= 0</code> → 0 sát thương, tóe lửa nhẹ, 0％ đau.
                </li>
                <li>
                  <strong style={{ color: 'var(--text)' }}>[Log #02 · Pháo Đài vs Hiệp Sĩ Bạc]:</strong> True Damage bỏ qua 100％ VIT → cần <em>Cover Move</em> + đóng băng 3s phá nhịp.
                </li>
                <li>
                  <strong style={{ color: 'var(--text)' }}>[Log #03 · Song Quốc Event 10]:</strong> <em>Wilbert</em> bắn <code className="font-mono-data text-xs">Fortress Breakthrough</code> xuyên giáp ép <em>Maple</em> nổ <em>Stout Guardian</em>; <em>Kuromu</em> truyền <code className="font-mono-data text-xs">Dead or Alive</code> qua <em>Knots</em> cứu <em>Frederica</em> 1 HP!
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold mb-2" style={{ color: 'var(--text-muted)' }}>
                Thang 5 Bậc Sát Nghiệp PK (Karma)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {[
                  { label: '0 Trắng', sub: 'An toàn', border: '#94a3b8' },
                  { label: '1–2 Cam', sub: 'Cảnh báo', border: '#f59e0b' },
                  { label: '3–5 Đỏ', sub: 'Phản Trắc', border: '#dc2626' },
                  { label: '6–9 Truy nã', sub: 'Khóa thành', border: '#991b1b' },
                  { label: '10+ Huyết', sub: 'Tai Ương', border: '#334155' },
                ].map((k) => (
                  <div
                    key={k.label}
                    className="rounded-lg p-2.5 text-xs border"
                    style={{ backgroundColor: 'var(--bg-soft)', borderColor: k.border }}
                  >
                    <div className="font-bold" style={{ color: 'var(--text)' }}>
                      {k.label}
                    </div>
                    <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {k.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'econ' && (
        <div
          className="surface-card rounded-2xl overflow-hidden"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          {filteredEcon.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[560px] text-[13px]">
                <thead>
                  <tr style={{ backgroundColor: 'var(--bg-soft)' }}>
                    <th className="py-2.5 px-3.5 text-xs font-bold border-b" style={{ borderColor: 'var(--border)' }}>
                      Mặt Hàng / Dịch Vụ
                    </th>
                    <th className="py-2.5 px-3.5 text-xs font-bold border-b" style={{ borderColor: 'var(--border)' }}>
                      Đơn Giá
                    </th>
                    <th className="py-2.5 px-3.5 text-xs font-bold border-b" style={{ borderColor: 'var(--border)' }}>
                      Hệ Tiền
                    </th>
                    <th className="py-2.5 px-3.5 text-xs font-bold border-b" style={{ borderColor: 'var(--border)' }}>
                      Ghi Chú Vận Hành
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEcon.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b last:border-b-0"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <td className="py-2.5 px-3.5 font-semibold">{row[0]}</td>
                      <td className="py-2.5 px-3.5 font-mono-data text-xs" style={{ color: 'var(--accent)' }}>
                        {row[1]}
                      </td>
                      <td className="py-2.5 px-3.5 font-medium">{row[2]}</td>
                      <td className="py-2.5 px-3.5" style={{ color: 'var(--text-muted)' }}>
                        {row[3]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptySearchState onReset={onClearSearch} />
          )}
        </div>
      )}
    </section>
  );
};
