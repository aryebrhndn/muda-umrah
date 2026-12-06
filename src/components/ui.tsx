import React from 'react';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import { PrayerBlock } from '../data/worship';

export const BrandLogo: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" fill="none" aria-hidden="true">
    <rect width="128" height="128" rx="28" fill="#FACC15" />
    <rect x="30" y="34" width="68" height="62" rx="8" fill="#1E293B" />
    <rect x="30" y="48" width="68" height="9" fill="#FACC15" />
    <rect x="74" y="66" width="12" height="20" rx="2" fill="#94A3B8" />
  </svg>
);

export const TopBar: React.FC<{
  title: string;
  subtitle?: string;
  showLogo?: boolean;
  onOpenProfile: () => void;
  rightExtra?: React.ReactNode;
}> = ({ title, subtitle, showLogo = false, onOpenProfile, rightExtra }) => (
  <header className="sticky top-0 z-20 box-border flex h-[76px] w-full items-center justify-between gap-3 border-b border-[#E2E8F0] bg-white px-4">
    <div className="flex min-w-0 items-center gap-3">
      {showLogo && <BrandLogo size={36} />}
      <div className="min-w-0">
        <h1 className="t-h1 truncate">{title}</h1>
        {subtitle && <p className="t-meta mt-0.5 truncate">{subtitle}</p>}
      </div>
    </div>
    <div className="flex shrink-0 items-center gap-2">
      {rightExtra}
      <button
        type="button"
        onClick={onOpenProfile}
        aria-label="Profil & Pengaturan"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] active:bg-[#F1F5F9]"
      >
        <User className="h-4.5 w-4.5" />
      </button>
    </div>
  </header>
);

export const SubPageHeader: React.FC<{
  title: string;
  onBack: () => void;
  right?: React.ReactNode;
}> = ({ title, onBack, right }) => (
  <header className="sticky top-0 z-20 box-border flex h-[76px] w-full items-center justify-between gap-2 border-b border-[#E2E8F0] bg-white px-4">
    <div className="flex min-w-0 items-center gap-2.5">
      <button
        type="button"
        onClick={onBack}
        aria-label="Kembali"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] active:bg-[#F1F5F9]"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <h1 className="t-h1 truncate">{title}</h1>
    </div>
    {right && <div className="shrink-0">{right}</div>}
  </header>
);

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  variant = 'primary',
}: {
  options: { id: T; label: string; badge?: string }[];
  value: T;
  onChange: (val: T) => void;
  variant?: 'primary' | 'sub';
}) {
  if (variant === 'sub') {
    return (
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
        {options.map((opt) => {
          const active = opt.id === value;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12px] font-bold transition-colors ${
                active
                  ? 'border-[#FDE047] bg-[#FACC15] text-[#0F172A]'
                  : 'border-[#E2E8F0] bg-white text-[#475569]'
              }`}
            >
              <span>{opt.label}</span>
              {opt.badge && (
                <span
                  className={`rounded px-1.5 py-0.2 text-[10.5px] tabular-nums ${
                    active ? 'bg-white/70 text-[#0F172A]' : 'bg-[#F1F5F9] text-[#64748B]'
                  }`}
                >
                  {opt.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className="grid gap-1 rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] p-1"
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={`truncate rounded-lg px-2 py-2 text-[12px] font-bold transition-colors ${
              active ? 'bg-[#334155] text-white' : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export const SectionLabel: React.FC<{ children: React.ReactNode; right?: React.ReactNode }> = ({
  children,
  right,
}) => (
  <div className="mb-2 flex items-center justify-between">
    <h2 className="t-label">{children}</h2>
    {right}
  </div>
);

export const FlatRow: React.FC<{
  icon?: React.ReactNode;
  title: string;
  meta?: string;
  badge?: string;
  onClick?: () => void;
  href?: string;
}> = ({ icon, title, meta, badge, onClick, href }) => {
  const inner = (
    <>
      {icon && (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#0F172A]">
          {icon}
        </span>
      )}
      <div className="min-w-0 flex-1 text-left">
        <div className="t-h3 truncate">{title}</div>
        {meta && <div className="t-meta truncate">{meta}</div>}
      </div>
      {badge && (
        <span className="shrink-0 rounded-md border border-[#FDE047] bg-[#FEFCE8] px-2 py-0.5 text-[11px] font-extrabold text-[#0F172A] tabular-nums">
          {badge}
        </span>
      )}
      <ChevronRight className="h-4 w-4 shrink-0 text-[#64748B]" />
    </>
  );

  const cls = 'flex w-full items-center gap-3 bg-white px-3.5 py-3 active:bg-[#F8FAFC]';

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
};

export const ProgressBar: React.FC<{
  percent: number;
  className?: string;
  fillClass?: string;
}> = ({ percent, className = '', fillClass = 'bg-[#FACC15]' }) => (
  <div className={`h-2 w-full overflow-hidden rounded-full bg-[#F1F5F9] ${className}`}>
    <div
      className={`h-full rounded-full transition-all duration-300 ${fillClass}`}
      style={{ width: `${Math.max(0, Math.min(100, percent))}%` }}
    />
  </div>
);

export const PrayerCard: React.FC<{
  prayer: PrayerBlock;
  highlight?: boolean;
  roleLabel?: string;
}> = ({ prayer, highlight = false, roleLabel }) => (
  <div
    className={`overflow-hidden rounded-2xl border ${
      highlight ? 'border-[#FDE047] bg-[#FEFCE8]' : 'border-[#E2E8F0] bg-white'
    }`}
  >
    <div
      className={`border-b px-4 py-3 ${
        highlight ? 'border-[#FDE047]/80 bg-[#FEF9C3]/60' : 'border-[#E2E8F0] bg-[#F8FAFC]'
      }`}
    >
      {roleLabel && (
        <div className="t-label mb-1 text-[#854D0E]">{roleLabel}</div>
      )}
      <h3 className="t-h3 break-words">{prayer.title}</h3>
      {prayer.source && (
        <span className="mt-1.5 inline-block max-w-full break-words rounded-md border border-[#E2E8F0] bg-white px-2 py-0.5 text-[11px] font-semibold leading-snug text-[#475569]">
          {prayer.source}
        </span>
      )}
    </div>

    <div className="space-y-3 p-4">
      <p className="font-arabic break-words rounded-xl border border-[#E2E8F0] bg-white px-4 py-3.5 text-[1.68rem] font-medium text-[#0F172A]">
        {prayer.arabic}
      </p>

      <div className="space-y-2">
        <div>
          <div className="t-label mb-0.5 text-[#64748B]">Bacaan Latin</div>
          <p className="break-words text-[14.5px] font-semibold leading-relaxed text-[#0F172A]">
            {prayer.latin}
          </p>
        </div>

        <div>
          <div className="t-label mb-0.5 text-[#64748B]">Arti</div>
          <p className="t-body break-words text-[#334155]">“{prayer.translation}”</p>
        </div>
      </div>

      {prayer.note && (
        <div className="rounded-xl border border-[#99F6E4] bg-[#F0FDF9] px-3.5 py-2.5">
          <div className="t-label mb-0.5 text-[#0F766E]">Catatan Praktis</div>
          <p className="t-meta break-words text-[#1E293B]">{prayer.note}</p>
        </div>
      )}
    </div>
  </div>
);
