import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Calculator,
  CalendarDays,
  CheckSquare,
  Compass,
  Gift,
  Landmark,
  MessageCircle,
  NotebookPen,
  Receipt,
  Repeat,
} from 'lucide-react';
import { EBOOK_CHAPTERS } from '../data/ebook';
import { UI_TEXT } from '../data/i18n';
import { formatIDR, formatSAR, useAppStore } from '../store/useAppStore';
import { PlanTarget, ProfileSubView, WorshipStep } from '../types';
import { ProgressBar, SectionLabel, TopBar } from './ui';

interface HomeTabProps {
  onOpenPlan: (target: PlanTarget) => void;
  onOpenWorship: (step: WorshipStep) => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenProfile: (sub?: ProfileSubView) => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  onOpenPlan,
  onOpenWorship,
  onOpenChapter,
  onOpenProfile,
}) => {
  const { state } = useAppStore();
  const t = UI_TEXT[state.lang].home;

  // Savings calculation
  const savingEntriesTotal = state.savings.entries.reduce((acc, e) => acc + e.amount, 0);
  const totalSaved = state.savings.initialCollected + savingEntriesTotal;
  const savePct =
    state.savings.targetAmount > 0
      ? Math.min(100, Math.round((totalSaved / state.savings.targetAmount) * 100))
      : 0;

  // Combined checklist progress
  const totalChecks = state.documents.length + state.packing.length + state.timeline.length;
  const doneChecks =
    state.documents.filter((d) => d.checked).length +
    state.packing.filter((p) => p.checked).length +
    state.timeline.filter((tl) => tl.checked).length;
  const checkPct = totalChecks ? Math.round((doneChecks / totalChecks) * 100) : 0;

  // Expenses total
  const totalExpenseIdr = state.expenses.reduce(
    (sum, item) => sum + (item.currency === 'SAR' ? item.amount * state.sarRate : item.amount),
    0
  );
  const totalExpenseSar = totalExpenseIdr / state.sarRate;

  // Next unread chapter
  const nextChapter =
    EBOOK_CHAPTERS.find((c) => !state.completedChapters.includes(c.id)) ?? EBOOK_CHAPTERS[0];
  const allRead = state.completedChapters.length >= EBOOK_CHAPTERS.length;

  // Next upcoming itinerary
  const nextAgenda = state.itinerary.find((i) => !i.done) ?? state.itinerary[0] ?? null;

  return (
    <div>
      <TopBar
        title="Muda Umrah"
        subtitle={t.tagline}
        showLogo
        onOpenProfile={() => onOpenProfile('root')}
      />

      <div className="space-y-4 px-4 pb-6 pt-4">
        {/* HERO BENTO: Savings Progress + Continue Reading Strip */}
        <div className="overflow-hidden rounded-2xl border border-[#FDE047] bg-[#FEFCE8]">
          <button
            type="button"
            onClick={() => onOpenPlan({ section: 'finance', finance: 'savings' })}
            className="block w-full p-4 text-left active:opacity-90"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                {t.savingsLabel}
              </span>
              <span className="rounded-md bg-[#FACC15] px-2 py-0.5 text-[11px] font-extrabold text-[#0F172A] tabular-nums">
                {savePct}%
              </span>
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-[22px] font-extrabold tracking-tight text-[#0F172A] tabular-nums">
                {formatIDR(totalSaved)}
              </span>
              <span className="text-[12px] font-semibold text-[#64748B] tabular-nums">
                / {formatIDR(state.savings.targetAmount)}
              </span>
            </div>
            <ProgressBar percent={savePct} className="mt-3 bg-white" fillClass="bg-[#334155]" />
          </button>

          {/* Integrated Slate Strip: Continue Reading */}
          <button
            type="button"
            onClick={() => onOpenChapter(nextChapter.id)}
            className="flex w-full items-center justify-between gap-2 bg-[#334155] px-4 py-2.5 text-left text-white active:bg-[#1E293B]"
          >
            <div className="flex min-w-0 items-center gap-2">
              <BookOpen className="h-4 w-4 shrink-0 text-[#FACC15]" />
              <span className="truncate text-[12.5px] font-bold">
                {allRead
                  ? t.readDone
                  : `${t.continueRead}: ${nextChapter.numberLabel} · ${nextChapter.title}`}
              </span>
            </div>
            <span className="shrink-0 text-[11px] font-bold text-[#CBD5E1] tabular-nums">
              {state.completedChapters.length}/{EBOOK_CHAPTERS.length}
            </span>
          </button>
        </div>

        {/* 2x2 LIVE BENTO METRIC GRID */}
        <div className="grid grid-cols-2 gap-2.5">
          {/* Checklist Bento */}
          <button
            type="button"
            onClick={() => onOpenPlan({ section: 'checklist', checklist: 'documents' })}
            className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-left active:bg-[#F8FAFC]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#334155]">
                <CheckSquare className="h-4 w-4" />
              </span>
              <span className="text-[11px] font-extrabold text-[#64748B] tabular-nums">{checkPct}%</span>
            </div>
            <div className="mt-3">
              <div className="text-[11.5px] font-bold text-[#64748B]">{t.checklist}</div>
              <div className="text-[16px] font-extrabold text-[#0F172A] tabular-nums">
                {doneChecks}
                <span className="text-[12px] font-semibold text-[#94A3B8]">/{totalChecks}</span>
              </div>
              <ProgressBar percent={checkPct} className="mt-2 h-1.5" />
            </div>
          </button>

          {/* Ibadah Live Counter Bento */}
          <button
            type="button"
            onClick={() => onOpenWorship('tawaf')}
            className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-left active:bg-[#F8FAFC]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FEFCE8] border border-[#FDE047] text-[#0F172A]">
                <Landmark className="h-4 w-4" />
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#94A3B8]" />
            </div>
            <div className="mt-3">
              <div className="text-[11.5px] font-bold text-[#64748B]">{t.ibadah}</div>
              <div className="mt-0.5 flex items-center gap-2 text-[13px] font-extrabold text-[#0F172A] tabular-nums">
                <span>Tawaf {state.tawafRound}/7</span>
                <span className="text-[#CBD5E1]">·</span>
                <span>Sa’i {state.saiLap}/7</span>
              </div>
              <div className="mt-1.5 text-[11px] font-semibold text-[#64748B]">
                Miqat · Doa · Tahallul
              </div>
            </div>
          </button>

          {/* Expenses Bento */}
          <button
            type="button"
            onClick={() => onOpenPlan({ section: 'finance', finance: 'expenses' })}
            className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-left active:bg-[#F8FAFC]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#334155]">
                <Receipt className="h-4 w-4" />
              </span>
              <span className="text-[11px] font-bold text-[#64748B] tabular-nums">
                {state.expenses.length} item
              </span>
            </div>
            <div className="mt-3">
              <div className="text-[11.5px] font-bold text-[#64748B]">{t.expenses}</div>
              <div className="truncate text-[15px] font-extrabold text-[#0F172A] tabular-nums">
                {formatIDR(totalExpenseIdr)}
              </div>
              <div className="text-[11px] font-semibold text-[#64748B] tabular-nums">
                ≈ {formatSAR(totalExpenseSar)}
              </div>
            </div>
          </button>

          {/* SAR Rate & Qibla Bento */}
          <button
            type="button"
            onClick={() => onOpenPlan({ section: 'finance', finance: 'currency' })}
            className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-left active:bg-[#F8FAFC]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#334155]">
                <Repeat className="h-4 w-4" />
              </span>
              <span className="rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[10.5px] font-bold text-[#475569]">
                SAR ↔ IDR
              </span>
            </div>
            <div className="mt-3">
              <div className="text-[11.5px] font-bold text-[#64748B]">{t.rateQibla}</div>
              <div className="text-[15px] font-extrabold text-[#0F172A] tabular-nums">
                {formatIDR(state.sarRate)}
              </div>
              <div className="text-[11px] font-semibold text-[#64748B]">1 SAR aktif</div>
            </div>
          </button>
        </div>

        {/* SINGLE COMPACT QUICK-TOOL STRIP (4 pills, 1 row) */}
        <div className="grid grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => onOpenPlan({ section: 'finance', finance: 'cost' })}
            className="flex flex-col items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-[#334155] active:bg-[#F8FAFC]"
          >
            <Calculator className="h-4 w-4" />
            <span className="text-[11px] font-bold">Biaya</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenPlan({ section: 'tools', tools: 'qibla' })}
            className="flex flex-col items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-[#334155] active:bg-[#F8FAFC]"
          >
            <Compass className="h-4 w-4" />
            <span className="text-[11px] font-bold">Kiblat</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenProfile('notes')}
            className="flex flex-col items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-[#334155] active:bg-[#F8FAFC]"
          >
            <NotebookPen className="h-4 w-4" />
            <span className="text-[11px] font-bold">Catatan</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenPlan({ section: 'schedule', schedule: 'souvenirs' })}
            className="flex flex-col items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-[#334155] active:bg-[#F8FAFC]"
          >
            <Gift className="h-4 w-4" />
            <span className="text-[11px] font-bold">Oleh-oleh</span>
          </button>
        </div>

        {/* NEXT AGENDA STRIP */}
        <button
          type="button"
          onClick={() => onOpenPlan({ section: 'schedule', schedule: 'itinerary' })}
          className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-3 text-left active:bg-[#F8FAFC]"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#334155]">
              <CalendarDays className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                {t.nextAgenda}
              </div>
              <div className="truncate text-[13.5px] font-bold text-[#0F172A]">
                {nextAgenda ? `${nextAgenda.time} · ${nextAgenda.title}` : t.noAgenda}
              </div>
            </div>
          </div>
          <span className="shrink-0 rounded-md bg-[#FEFCE8] border border-[#FDE047] px-2.5 py-1 text-[11px] font-bold text-[#0F172A]">
            {nextAgenda ? nextAgenda.date.slice(5) : t.addAgenda}
          </span>
        </button>

        {/* COMPACT 1-ROW WHATSAPP SERVICES BAR */}
        <section>
          <SectionLabel>{t.services}</SectionLabel>
          <div className="grid grid-cols-3 gap-2">
            {[
              {
                label: 'Transport',
                href: "https://wa.me/6285804037293?text=Assalamu'alaikum%2C%20saya%20dari%20Muda%20Umrah%20ingin%20tanya%20transportasi%20umrah",
              },
              {
                label: 'Muthowif',
                href: "https://wa.me/6285804037293?text=Assalamu'alaikum%2C%20saya%20dari%20Muda%20Umrah%20ingin%20booking%20muthowif",
              },
              {
                label: 'Visa Umrah',
                href: "https://wa.me/6285804037293?text=Assalamu'alaikum%2C%20saya%20dari%20Muda%20Umrah%20ingin%20urus%20visa%20umrah",
              },
            ].map((srv) => (
              <a
                key={srv.label}
                href={srv.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-[#F1F5F9] px-2 py-2.5 text-[12px] font-bold text-[#334155] active:bg-[#E2E8F0]"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{srv.label}</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
