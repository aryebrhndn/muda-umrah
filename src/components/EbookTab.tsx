import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Copy,
  Lightbulb,
  ListChecks,
  MessageSquareText,
  Quote,
  Smartphone,
} from 'lucide-react';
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

/** Auto-bolds semantic lead-in text before a colon (e.g. "Low Season: ...") for fast scanning */
function renderRichLine(text: string): React.ReactNode {
  const colonIdx = text.indexOf(':');
  if (colonIdx > 2 && colonIdx < 58 && !text.slice(0, colonIdx).includes('http')) {
    return (
      <>
        <strong className="font-bold text-[#0F172A]">{text.slice(0, colonIdx + 1)}</strong>
        <span>{text.slice(colonIdx + 1)}</span>
      </>
    );
  }
  return text;
}

/** Highlights editable [placeholders] inside WhatsApp chat templates */
function renderTemplateText(text: string): React.ReactNode {
  const parts = text.split(/(\[[^\]]+\])/g);
  return parts.map((part, idx) =>
    part.startsWith('[') && part.endsWith(']') ? (
      <span
        key={idx}
        className="rounded bg-[#FEF08A] px-1.5 py-0.5 font-bold text-[#0F172A]"
      >
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

const TemplateCard: React.FC<{
  title?: string;
  text: string;
  copied: boolean;
  copyLabel: string;
  copiedLabel: string;
  onCopy: () => void;
  bodySizeClass?: string;
}> = ({ title, text, copied, copyLabel, copiedLabel, onCopy, bodySizeClass = 'text-[14px]' }) => (
  <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white">
    <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
      <div className="min-w-0">
        <div className="t-label flex items-center gap-1.5 text-[#0F766E]">
          <MessageSquareText className="h-3.5 w-3.5 shrink-0" />
          <span>Template Chat · Siap Salin</span>
        </div>
        {title && <h3 className="t-h3 mt-1">{title}</h3>}
      </div>
      <button
        type="button"
        onClick={onCopy}
        className={`flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-[12px] font-extrabold transition-colors ${
          copied
            ? 'border-[#0F766E] bg-[#CCFBF1] text-[#0F172A]'
            : 'border-[#0F172A] bg-[#FACC15] text-[#0F172A] active:bg-[#EAB308]'
        }`}
      >
        {copied ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? copiedLabel : copyLabel}
      </button>
    </div>

    <div className="p-3.5">
      <div
        className={`whitespace-pre-wrap rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 font-sans leading-[1.75] text-[#1E293B] ${bodySizeClass}`}
      >
        {renderTemplateText(text)}
      </div>
      <p className="t-meta mt-2.5 flex items-center gap-1.5">
        <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-sm bg-[#FEF08A] border border-[#CA8A04]" />
        <span>Ganti teks bertanda kuning sebelum dikirim ke WhatsApp.</span>
      </p>
    </div>
  </div>
);

const AppsCard: React.FC<{
  title?: string;
  apps: { name: string; role: string }[];
}> = ({ title, apps }) => (
  <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white">
    <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
      <div>
        <div className="t-label flex items-center gap-1.5 text-[#334155]">
          <Smartphone className="h-3.5 w-3.5 shrink-0" />
          <span>Daftar Aplikasi Pendukung</span>
        </div>
        {title && <h3 className="t-h3 mt-0.5">{title}</h3>}
      </div>
      <span className="shrink-0 rounded-lg border border-[#FDE047] bg-[#FEFCE8] px-2.5 py-1 text-[12px] font-extrabold text-[#0F172A] tabular-nums">
        {apps.length} App
      </span>
    </div>
    <div className="divide-y divide-[#E2E8F0]">
      {apps.map((app, j) => (
        <div key={j} className="flex items-start gap-3 px-4 py-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-[12px] font-extrabold text-[#0F172A] tabular-nums">
            {j + 1}
          </span>
          <div className="min-w-0 flex-1">
            <div className="t-h3">{app.name}</div>
            <div className="t-meta mt-0.5">{app.role}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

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

  /* ==================== CHAPTER READER VIEW ==================== */
  if (activeChapter) {
    const isDone = state.completedChapters.includes(activeChapter.id);
    const nextChapter = EBOOK_CHAPTERS[activeChapterIndex + 1] ?? null;
    const bodySize =
      state.readerFontSize === 'sm'
        ? 'text-[14px] leading-[1.68]'
        : state.readerFontSize === 'lg'
        ? 'text-[17.5px] leading-[1.75]'
        : 'text-[15.5px] leading-[1.72]';

    return (
      <div className="pb-10">
        <SubPageHeader
          title={activeChapter.numberLabel}
          onBack={() => onSelectChapter(null)}
          right={
            <div className="flex items-center gap-1.5">
              <div
                role="group"
                aria-label="Ukuran huruf"
                className="flex rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-0.5 text-[12px] font-extrabold"
              >
                {(['sm', 'md', 'lg'] as const).map((sz, idx) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setReaderFontSize(sz)}
                    className={`rounded-md px-2 py-1 transition-colors ${
                      state.readerFontSize === sz
                        ? 'bg-[#0F172A] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {idx === 0 ? 'A-' : idx === 1 ? 'A' : 'A+'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => toggleChapterDone(activeChapter.id)}
                className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[12px] font-extrabold ${
                  isDone
                    ? 'border-[#0F172A] bg-[#FACC15] text-[#0F172A]'
                    : 'border-[#CBD5E1] bg-white text-[#334155]'
                }`}
              >
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                {isDone ? t.done : t.markDone}
              </button>
            </div>
          }
        />

        <article className="space-y-5 px-4 pt-4">
          {/* Illustrated Chapter Hero Card */}
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
            <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#FEFCE8]">
              <img
                src={activeChapter.image}
                alt={activeChapter.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-[#FDE047] bg-[#FEFCE8] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0F172A]">
                  {activeChapter.numberLabel}
                </span>
                {activeChapter.roadmapStep && (
                  <span className="rounded-md bg-[#F1F5F9] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#334155]">
                    Langkah {activeChapter.roadmapStep} dari 10
                  </span>
                )}
              </div>
              <h1 className="mt-2.5 text-[22px] font-extrabold leading-snug tracking-tight text-[#0F172A]">
                {activeChapter.title}
              </h1>
              <p className="t-meta mt-1.5 text-[13.5px]">
                {activeChapter.subtitle ?? activeChapter.summary}
              </p>
            </div>
          </div>

          {/* Semantic Structured Content Blocks */}
          <div className={`space-y-4 text-[#1E293B] ${bodySize}`}>
            {activeChapter.blocks.map((block, i) => {
              if (block.type === 'heading') {
                return (
                  <div key={i} className="pt-2">
                    <h2 className="t-h2 border-l-4 border-[#FACC15] pl-3">
                      {block.title}
                    </h2>
                  </div>
                );
              }
              if (block.type === 'paragraph') {
                return (
                  <p key={i} className="px-0.5 text-[#1E293B]">
                    {block.text}
                  </p>
                );
              }
              if (block.type === 'quote') {
                return (
                  <blockquote
                    key={i}
                    className="rounded-2xl border border-[#FDE047] bg-[#FEFCE8] p-4"
                  >
                    <div className="t-label mb-1.5 flex items-center gap-1.5 text-[#854D0E]">
                      <Quote className="h-3.5 w-3.5" />
                      <span>Inti Penting</span>
                    </div>
                    <p className="font-semibold text-[#0F172A]">{block.text}</p>
                  </blockquote>
                );
              }
              if (block.type === 'bullets' && block.items) {
                return (
                  <div
                    key={i}
                    className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white"
                  >
                    <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
                      <div className="t-label flex items-center gap-1.5 text-[#334155]">
                        <ListChecks className="h-3.5 w-3.5" />
                        <span>Poin Penting</span>
                      </div>
                      {block.title && <h3 className="t-h3 mt-0.5">{block.title}</h3>}
                    </div>
                    <ul className="divide-y divide-[#F1F5F9] px-4 py-1">
                      {block.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-3 py-3">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#FACC15] ring-2 ring-[#0F172A]/15" />
                          <span className="min-w-0 flex-1">{renderRichLine(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }
              if (block.type === 'steps' && block.items) {
                return (
                  <div
                    key={i}
                    className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white"
                  >
                    <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
                      <div className="t-label text-[#334155]">Urutan Langkah</div>
                      {block.title && <h3 className="t-h3 mt-0.5">{block.title}</h3>}
                    </div>
                    <ol className="divide-y divide-[#F1F5F9] px-4 py-1">
                      {block.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-3 py-3">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#0F172A] bg-[#FACC15] text-[12px] font-extrabold text-[#0F172A] tabular-nums">
                            {j + 1}
                          </span>
                          <span className="min-w-0 flex-1">{renderRichLine(item)}</span>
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
                    className="rounded-2xl border border-[#99F6E4] bg-[#F0FDF9] p-4"
                  >
                    <div className="t-label mb-1 flex items-center gap-1.5 text-[#0F766E]">
                      <Lightbulb className="h-3.5 w-3.5 shrink-0" />
                      <span>Tips Praktis</span>
                    </div>
                    {block.title && <div className="t-h3 mb-1">{block.title}</div>}
                    <p className="text-[#1E293B]">{block.text}</p>
                  </div>
                );
              }
              if (block.type === 'warning') {
                return (
                  <div
                    key={i}
                    className="rounded-2xl border border-[#FCD34D] bg-[#FFFBEB] p-4"
                  >
                    <div className="t-label mb-1 flex items-center gap-1.5 text-[#B45309]">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                      <span>Perhatian Penting</span>
                    </div>
                    {block.title && <div className="t-h3 mb-1">{block.title}</div>}
                    <p className="text-[#1E293B]">{block.text}</p>
                  </div>
                );
              }
              if (block.type === 'template' && block.text) {
                const key = `tpl-${i}`;
                return (
                  <TemplateCard
                    key={i}
                    title={block.title}
                    text={block.text}
                    copied={copiedKey === key}
                    copyLabel={t.copy}
                    copiedLabel={t.copied}
                    onCopy={() => handleCopy(key, block.text!)}
                    bodySizeClass={bodySize}
                  />
                );
              }
              if (block.type === 'apps' && block.apps) {
                return <AppsCard key={i} title={block.title} apps={block.apps} />;
              }
              return null;
            })}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                markChapterDone(activeChapter.id);
                onSelectChapter(nextChapter ? nextChapter.id : null);
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#0F172A] bg-[#FACC15] px-4 py-3.5 text-[14px] font-extrabold text-[#0F172A] active:bg-[#EAB308]"
            >
              <span>
                {nextChapter ? `${t.nextChapter} · ${nextChapter.numberLabel}` : t.finishEbook}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </article>
      </div>
    );
  }

  /* ==================== MAIN PANDUAN INDEX VIEW ==================== */
  const completedCount = state.completedChapters.length;
  const totalChapters = EBOOK_CHAPTERS.length;
  const pct = Math.round((completedCount / totalChapters) * 100);

  return (
    <div>
      <TopBar
        title={t.title}
        subtitle="Ebook 13 Bab · Peta Alur · Template"
        onOpenProfile={onOpenProfile}
        rightExtra={
          <span className="rounded-lg border border-[#FDE047] bg-[#FEFCE8] px-2.5 py-1 text-[12px] font-extrabold text-[#0F172A] tabular-nums">
            {completedCount}/{totalChapters}
          </span>
        }
      />

      <div className="space-y-4 px-4 pb-8 pt-3.5">
        {/* Compact Reading Progress Summary */}
        <div className="rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-3">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="t-label flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 text-[#0F172A]" />
              Progress Bacaan Ebook
            </span>
            <span className="text-[12px] font-extrabold text-[#0F172A] tabular-nums">{pct}%</span>
          </div>
          <ProgressBar percent={pct} />
        </div>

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

        {/* Segment 1: Illustrated 13 Chapters List */}
        {segment === 'chapters' && (
          <div className="space-y-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
              <p className="t-meta">
                Baca berurutan dari <strong className="text-[#0F172A]">Pengantar</strong> hingga{' '}
                <strong className="text-[#0F172A]">Bab 12</strong>. Setiap bab dilengkapi pengatur
                ukuran huruf (<strong className="text-[#0F172A]">A- / A / A+</strong>).
              </p>
            </div>

            <div className="space-y-2.5">
              {EBOOK_CHAPTERS.map((ch) => {
                const done = state.completedChapters.includes(ch.id);
                const roleBadge = ch.roadmapStep
                  ? `Langkah ${ch.roadmapStep} · ${ch.numberLabel}`
                  : ch.numberLabel;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      onSelectChapter(ch.id);
                      window.scrollTo({ top: 0, behavior: 'instant' });
                    }}
                    className="flex w-full items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-2.5 text-left transition-colors active:bg-[#F8FAFC]"
                  >
                    <div className="relative h-[68px] w-[104px] shrink-0 overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#FEFCE8]">
                      <img
                        src={ch.image}
                        alt={ch.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      {done && (
                        <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-[#0F172A] bg-[#FACC15] text-[#0F172A]">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1 py-0.5">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`t-label rounded px-1.5 py-0.5 ${
                            done
                              ? 'bg-[#FEFCE8] text-[#854D0E]'
                              : 'bg-[#F1F5F9] text-[#475569]'
                          }`}
                        >
                          {roleBadge}
                        </span>
                      </div>
                      <h3 className="t-h3 mt-1 line-clamp-2">{ch.title}</h3>
                      <p className="t-meta mt-0.5 line-clamp-2">{ch.summary}</p>
                    </div>

                    <ChevronRight className="h-4 w-4 shrink-0 text-[#64748B]" />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Segment 2: 10-Step Illustrated Vertical Roadmap */}
        {segment === 'roadmap' && (
          <div className="space-y-3">
            <div className="rounded-xl border border-[#FDE047] bg-[#FEFCE8] px-3.5 py-2.5">
              <div className="t-label text-[#854D0E]">Urutan Nyata di Lapangan</div>
              <p className="t-meta mt-0.5 text-[#1E293B]">
                Ikuti 10 langkah berurutan dari persiapan di Indonesia sampai ibadah umrah. Ketuk
                kartu mana saja untuk membaca bab panduannya.
              </p>
            </div>

            <div className="relative space-y-3 pl-5 before:absolute before:bottom-6 before:left-[13px] before:top-6 before:w-0.5 before:bg-[#CBD5E1]">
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
                    className="relative flex w-full items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-2.5 text-left active:bg-[#F8FAFC]"
                  >
                    <span
                      className={`z-10 -ml-[31px] flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-[12px] font-extrabold tabular-nums ${
                        done
                          ? 'border-[#0F172A] bg-[#FACC15] text-[#0F172A]'
                          : 'border-[#0F172A] bg-white text-[#0F172A]'
                      }`}
                    >
                      {done ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : item.step}
                    </span>

                    <div className="h-[60px] w-[92px] shrink-0 overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#FEFCE8]">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="t-label text-[#475569]">
                        Langkah {String(item.step).padStart(2, '0')}
                      </div>
                      <div className="t-h3 mt-0.5">{item.title}</div>
                      <p className="t-meta mt-0.5 line-clamp-2">{item.summary}</p>
                    </div>

                    <ChevronRight className="h-4 w-4 shrink-0 text-[#64748B]" />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Segment 3: Structured Templates & 11 Essential Apps */}
        {segment === 'appendix' && (
          <div className="space-y-5">
            {/* Part 1 Header: WhatsApp Chat Templates */}
            <section className="space-y-3">
              <div className="rounded-xl border border-[#99F6E4] bg-[#F0FDF9] px-4 py-3">
                <div className="t-label text-[#0F766E]">Bagian 01 · Template Chat WhatsApp</div>
                <h2 className="t-h2 mt-0.5">4 Pesan Transportasi Siap Salin</h2>
                <p className="t-meta mt-1 text-[#1E293B]">
                  Gunakan pesan berbahasa Inggris berikut untuk memesan mobil & meminta surat
                  Tafweej. Ketuk <strong>Salin</strong> lalu ganti bagian berwarna kuning{' '}
                  <span className="rounded bg-[#FEF08A] px-1 font-bold text-[#0F172A]">[...]</span>.
                </p>
              </div>

              {appendixChapter.blocks.map((block, i) => {
                if (block.type !== 'template' || !block.text) return null;
                const key = `app-tpl-${i}`;
                return (
                  <TemplateCard
                    key={key}
                    title={block.title}
                    text={block.text}
                    copied={copiedKey === key}
                    copyLabel={t.copy}
                    copiedLabel={t.copied}
                    onCopy={() => handleCopy(key, block.text!)}
                  />
                );
              })}
            </section>

            {/* Part 2 Header: Essential Saudi Apps */}
            <section className="space-y-3">
              <div className="rounded-xl border border-[#FDE047] bg-[#FEFCE8] px-4 py-3">
                <div className="t-label text-[#854D0E]">Bagian 02 · Aplikasi Wajib di Saudi</div>
                <h2 className="t-h2 mt-0.5">Pasang Sebelum Berangkat</h2>
                <p className="t-meta mt-1 text-[#1E293B]">
                  Daftar aplikasi resmi dan transportasi yang paling dibutuhkan selama perjalanan di
                  Madinah, Makkah, dan Jeddah.
                </p>
              </div>

              {appendixChapter.blocks.map((block, i) => {
                if (block.type !== 'apps' || !block.apps) return null;
                return <AppsCard key={`apps-${i}`} title={block.title} apps={block.apps} />;
              })}
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
