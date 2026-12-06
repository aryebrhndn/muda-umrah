import React, { useState } from 'react';
import { AlertTriangle, Check, ChevronRight, Copy, Lightbulb } from 'lucide-react';
import { EBOOK_CHAPTERS, EbookChapter, ROADMAP_STEPS } from '../data/ebook';
import { UI_TEXT } from '../data/i18n';
import { useAppStore } from '../store/useAppStore';
import { GuideSegment } from '../types';
import { ProgressBar, SegmentedControl, SubPageHeader, TopBar } from './ui';

interface EbookTabProps {
  activeChapterId: string | null;
  segment: GuideSegment;
  onSelectChapter: (id: string | null) => void;
  onChangeSegment: (seg: GuideSegment) => void;
  onOpenProfile: () => void;
}

export const EbookTab: React.FC<EbookTabProps> = ({
  activeChapterId,
  segment,
  onSelectChapter,
  onChangeSegment,
  onOpenProfile,
}) => {
  const { state, toggleChapterDone, markChapterDone, setReaderFontSize } = useAppStore();
  const t = UI_TEXT[state.lang].guide;
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeChapterIndex = activeChapterId
    ? EBOOK_CHAPTERS.findIndex((c) => c.id === activeChapterId)
    : -1;
  const activeChapter: EbookChapter | null =
    activeChapterIndex >= 0 ? EBOOK_CHAPTERS[activeChapterIndex] : null;

  const appendixChapter = EBOOK_CHAPTERS[EBOOK_CHAPTERS.length - 1];

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  if (activeChapter) {
    const isDone = state.completedChapters.includes(activeChapter.id);
    const nextChapter = EBOOK_CHAPTERS[activeChapterIndex + 1] ?? null;
    const bodySize =
      state.readerFontSize === 'sm'
        ? 'text-[13px]'
        : state.readerFontSize === 'lg'
        ? 'text-[16px]'
        : 'text-[14.5px]';

    return (
      <div className="pb-10">
        <SubPageHeader
          title={activeChapter.numberLabel}
          onBack={() => onSelectChapter(null)}
          right={
            <div className="flex items-center gap-1.5">
              <div className="flex rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5 text-[11px] font-bold">
                {(['sm', 'md', 'lg'] as const).map((sz, idx) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setReaderFontSize(sz)}
                    className={`rounded px-1.5 py-1 ${
                      state.readerFontSize === sz ? 'bg-[#334155] text-white' : 'text-[#64748B]'
                    }`}
                  >
                    {idx === 0 ? 'A-' : idx === 1 ? 'A' : 'A+'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => toggleChapterDone(activeChapter.id)}
                className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[12px] font-bold ${
                  isDone
                    ? 'border-[#FDE047] bg-[#FACC15] text-[#0F172A]'
                    : 'border-[#E2E8F0] bg-white text-[#334155]'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
                {isDone ? t.done : t.markDone}
              </button>
            </div>
          }
        />

        <article className="space-y-4 px-4 pt-5">
          {activeChapter.roadmapStep && (
            <span className="inline-block rounded-md border border-[#FDE047] bg-[#FEFCE8] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#334155]">
              Langkah {activeChapter.roadmapStep} dari 10
            </span>
          )}
          <div>
            <h1 className="text-[20px] font-extrabold leading-snug text-[#0F172A]">
              {activeChapter.title}
            </h1>
            {activeChapter.subtitle && (
              <p className="mt-1 text-[13px] text-[#64748B]">{activeChapter.subtitle}</p>
            )}
          </div>

          <div className={`space-y-4 leading-relaxed text-[#334155] ${bodySize}`}>
            {activeChapter.blocks.map((block, i) => {
              if (block.type === 'heading') {
                return (
                  <h2 key={i} className="pt-2 text-[15px] font-extrabold text-[#0F172A]">
                    {block.title}
                  </h2>
                );
              }
              if (block.type === 'paragraph') return <p key={i}>{block.text}</p>;
              if (block.type === 'quote') {
                return (
                  <blockquote
                    key={i}
                    className="rounded-xl border-l-4 border-[#FACC15] bg-[#FEFCE8] px-4 py-3 font-medium text-[#0F172A]"
                  >
                    {block.text}
                  </blockquote>
                );
              }
              if (block.type === 'bullets' && block.items) {
                return (
                  <div key={i} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                    {block.title && (
                      <h3 className="mb-2.5 text-[13.5px] font-bold text-[#0F172A]">{block.title}</h3>
                    )}
                    <ul className="space-y-2">
                      {block.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#475569]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }
              if (block.type === 'steps' && block.items) {
                return (
                  <div key={i} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                    {block.title && (
                      <h3 className="mb-3 text-[13.5px] font-bold text-[#0F172A]">{block.title}</h3>
                    )}
                    <ol className="space-y-2.5">
                      {block.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#FACC15] text-[12px] font-extrabold text-[#0F172A] tabular-nums">
                            {j + 1}
                          </span>
                          <span className="pt-0.5">{item}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                );
              }
              if (block.type === 'tip') {
                return (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-xl border border-[#FDE047] bg-[#FEFCE8] p-3.5"
                  >
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#CA8A04]" />
                    <div className="space-y-0.5">
                      {block.title && <div className="text-[13px] font-bold text-[#0F172A]">{block.title}</div>}
                      <p className="text-[13px] text-[#334155]">{block.text}</p>
                    </div>
                  </div>
                );
              }
              if (block.type === 'warning') {
                return (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-xl border border-[#CBD5E1] bg-[#F1F5F9] p-3.5"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#334155]" />
                    <div className="space-y-0.5">
                      {block.title && <div className="text-[13px] font-bold text-[#0F172A]">{block.title}</div>}
                      <p className="text-[13px] text-[#334155]">{block.text}</p>
                    </div>
                  </div>
                );
              }
              if (block.type === 'template' && block.text) {
                const key = `tpl-${i}`;
                return (
                  <div key={i} className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                    <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                      <span className="text-[12.5px] font-bold text-[#0F172A]">{block.title}</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(key, block.text!)}
                        className="flex items-center gap-1 rounded-md bg-[#FACC15] px-2.5 py-1 text-[11px] font-bold text-[#0F172A]"
                      >
                        {copiedKey === key ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        {copiedKey === key ? t.copied : t.copy}
                      </button>
                    </div>
                    <pre className="whitespace-pre-wrap p-3.5 font-sans text-[12.5px] leading-relaxed text-[#334155]">
                      {block.text}
                    </pre>
                  </div>
                );
              }
              if (block.type === 'apps' && block.apps) {
                return (
                  <div key={i} className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                    {block.title && (
                      <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[13px] font-bold text-[#0F172A]">
                        {block.title}
                      </div>
                    )}
                    <div className="divide-y divide-[#E2E8F0]">
                      {block.apps.map((app, j) => (
                        <div key={j} className="flex items-start gap-3 px-3.5 py-2.5">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#F1F5F9] text-[11px] font-bold text-[#334155] tabular-nums">
                            {j + 1}
                          </span>
                          <div className="min-w-0">
                            <div className="text-[13px] font-bold text-[#0F172A]">{app.name}</div>
                            <div className="text-[12px] text-[#64748B]">{app.role}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>

          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                markChapterDone(activeChapter.id);
                onSelectChapter(nextChapter ? nextChapter.id : null);
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-4 py-3.5 text-[14px] font-extrabold text-[#0F172A]"
            >
              {nextChapter ? `${t.nextChapter} · ${nextChapter.numberLabel}` : t.finishEbook}
            </button>
          </div>
        </article>
      </div>
    );
  }

  const completedCount = state.completedChapters.length;
  const totalChapters = EBOOK_CHAPTERS.length;
  const pct = Math.round((completedCount / totalChapters) * 100);

  return (
    <div>
      <TopBar
        title={t.title}
        onOpenProfile={onOpenProfile}
        rightExtra={
          <span className="rounded-md border border-[#FDE047] bg-[#FEFCE8] px-2 py-1 text-[11px] font-extrabold text-[#0F172A] tabular-nums">
            {completedCount}/{totalChapters}
          </span>
        }
      />

      <div className="space-y-4 px-4 pb-6 pt-3.5">
        <ProgressBar percent={pct} />

        {/* 3-Segment Guide Switcher */}
        <SegmentedControl
          value={segment}
          onChange={onChangeSegment}
          options={[
            { id: 'chapters', label: t.chapters },
            { id: 'roadmap', label: t.roadmap },
            { id: 'appendix', label: t.appendix },
          ]}
        />

        {/* Segment 1: Chapters List */}
        {segment === 'chapters' && (
          <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
            {EBOOK_CHAPTERS.map((ch) => {
              const done = state.completedChapters.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    onSelectChapter(ch.id);
                    window.scrollTo({ top: 0, behavior: 'instant' });
                  }}
                  className="flex w-full items-center gap-3 px-3.5 py-3 text-left active:bg-[#F8FAFC]"
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-[11px] font-extrabold tabular-nums ${
                      done
                        ? 'border-[#FDE047] bg-[#FACC15] text-[#0F172A]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
                    }`}
                  >
                    {done ? <Check className="h-4 w-4" /> : ch.id === 'ch-0' ? '0' : ch.id.replace('ch-', '')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      {ch.numberLabel}
                    </div>
                    <div className="truncate text-[13.5px] font-bold text-[#0F172A]">{ch.title}</div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                </button>
              );
            })}
          </div>
        )}

        {/* Segment 2: 10-Step Visual Vertical Roadmap */}
        {segment === 'roadmap' && (
          <div className="relative space-y-2.5 pl-4 before:absolute before:bottom-4 before:left-[23px] before:top-4 before:w-0.5 before:bg-[#CBD5E1]">
            {ROADMAP_STEPS.map((item) => {
              const done = state.completedChapters.includes(item.chapterId);
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => {
                    onSelectChapter(item.chapterId);
                    window.scrollTo({ top: 0, behavior: 'instant' });
                  }}
                  className="relative flex w-full items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3 text-left active:bg-[#F8FAFC]"
                >
                  <span
                    className={`z-10 -ml-5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-[11px] font-extrabold tabular-nums ${
                      done
                        ? 'border-[#FACC15] bg-[#FACC15] text-[#0F172A]'
                        : 'border-[#334155] bg-white text-[#334155]'
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : item.step}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13.5px] font-bold text-[#0F172A]">{item.title}</div>
                    <div className="truncate text-[12px] text-[#64748B]">{item.summary}</div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#94A3B8]" />
                </button>
              );
            })}
          </div>
        )}

        {/* Segment 3: Direct Templates & 11 Apps */}
        {segment === 'appendix' && (
          <div className="space-y-3.5">
            {appendixChapter.blocks.map((block, i) => {
              if (block.type === 'template' && block.text) {
                const key = `app-tpl-${i}`;
                return (
                  <div key={i} className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                    <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                      <span className="text-[12.5px] font-bold text-[#0F172A]">{block.title}</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(key, block.text!)}
                        className="flex items-center gap-1 rounded-md bg-[#FACC15] px-2.5 py-1 text-[11px] font-bold text-[#0F172A]"
                      >
                        {copiedKey === key ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        {copiedKey === key ? t.copied : t.copy}
                      </button>
                    </div>
                    <pre className="whitespace-pre-wrap p-3.5 font-sans text-[12.5px] leading-relaxed text-[#334155]">
                      {block.text}
                    </pre>
                  </div>
                );
              }
              if (block.type === 'apps' && block.apps) {
                return (
                  <div key={i} className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                    <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[13px] font-bold text-[#0F172A]">
                      {block.title}
                    </div>
                    <div className="divide-y divide-[#E2E8F0]">
                      {block.apps.map((app, j) => (
                        <div key={j} className="flex items-start gap-3 px-3.5 py-2.5">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#F1F5F9] text-[11px] font-bold text-[#334155] tabular-nums">
                            {j + 1}
                          </span>
                          <div className="min-w-0">
                            <div className="text-[13px] font-bold text-[#0F172A]">{app.name}</div>
                            <div className="text-[12px] text-[#64748B]">{app.role}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>
        )}
      </div>
    </div>
  );
};
