import React from 'react';
import type { SourceLabel } from '../types/nwo';

export function SourceText({ src }: { src: SourceLabel }) {
  const colorMap: Record<SourceLabel, string> = {
    CANON: 'text-sky-700 dark:text-sky-300',
    EXPANDED: 'text-teal-700 dark:text-teal-300',
    ORIGINAL: 'text-violet-700 dark:text-violet-300',
  };
  const labelMap: Record<SourceLabel, string> = {
    CANON: 'Canon',
    EXPANDED: 'Expanded',
    ORIGINAL: 'Original',
  };
  return (
    <span
      className={`font-semibold text-[11px] tracking-wide ${colorMap[src]}`}
      style={{
        color:
          src === 'CANON'
            ? 'var(--accent)'
            : src === 'EXPANDED'
              ? 'var(--good)'
              : 'var(--accent-2)',
      }}
    >
      {labelMap[src]}
    </span>
  );
}

export function SectionHeader({
  title,
  meta,
}: {
  title: string;
  meta?: string;
}) {
  return (
    <div
      className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 mt-6 mb-4 first:mt-0 border-b"
      style={{ borderColor: 'var(--border)' }}
    >
      <h2 className="text-lg font-extrabold tracking-tight" style={{ color: 'var(--text)' }}>
        {title}
      </h2>
      {meta && (
        <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
          {meta}
        </span>
      )}
    </div>
  );
}

export function SegmentedTabs<T extends string>({
  items,
  active,
  onChange,
}: {
  items: { id: T; label: string }[];
  active: T;
  onChange: (id: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5 mb-4" role="tablist">
      {items.map((item) => {
        const isActive = item.id === active;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: isActive ? 'var(--accent)' : 'var(--bg-soft)',
              color: isActive ? 'var(--accent-ink)' : 'var(--text-muted)',
              border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border-strong)'}`,
            }}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export function EmptySearchState({
  label,
  onReset,
}: {
  label?: string;
  onReset?: () => void;
}) {
  return (
    <div
      className="surface-card rounded-xl p-8 text-center col-span-full"
      style={{ color: 'var(--text-muted)' }}
    >
      <p className="text-sm font-medium mb-3">
        {label ?? 'Không có mục nào khớp với bộ lọc hoặc từ khóa tìm kiếm hiện tại.'}
      </p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-opacity hover:opacity-90"
          style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
        >
          Đặt lại bộ lọc
        </button>
      )}
    </div>
  );
}
