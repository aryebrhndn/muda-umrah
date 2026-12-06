import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpenText,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Lightbulb,
  X,
  ZoomIn,
} from 'lucide-react';
import guidebookData from '../data/guidebook.json';

interface GuidebookModalProps {
  open: boolean;
  onClose: () => void;
}

type FontScale = 'sm' | 'md' | 'lg';

type SlideId = 'overview' | (typeof guidebookData.sections)[number]['id'] | 'faq';

interface ScreenshotInfo {
  src: string;
  caption: string;
}

const SLIDES: { id: SlideId; label: string }[] = [
  { id: 'overview', label: 'Mulai' },
  ...guidebookData.sections.map((s) => ({ id: s.id as SlideId, label: s.shortLabel })),
  { id: 'faq', label: 'FAQ' },
];

const PhoneScreenshotCard: React.FC<{
  screenshot: ScreenshotInfo;
  accent: 'yellow' | 'teal';
  onZoom: (shot: ScreenshotInfo) => void;
}> = ({ screenshot, accent, onZoom }) => (
  <div className="flex flex-col items-center rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3.5">
    <div className="mb-2.5 flex w-full items-center justify-between gap-2">
      <span
        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0F172A] ${
          accent === 'yellow'
            ? 'border-[#0F172A] bg-[#FACC15]'
            : 'border-[#0F766E] bg-[#CCFBF1]'
        }`}
      >
        Tampilan Asli di HP
      </span>
      <button
        type="button"
        onClick={() => onZoom(screenshot)}
        className="flex items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 text-[11.5px] font-bold text-[#0F172A] active:bg-[#F1F5F9]"
      >
        <ZoomIn className="h-3.5 w-3.5" />
        Perbesar
      </button>
    </div>

    <button
      type="button"
      onClick={() => onZoom(screenshot)}
      aria-label={`Perbesar ${screenshot.caption}`}
      className="group w-[215px] rounded-[22px] border-2 border-[#0F172A] bg-[#0F172A] p-1.5 text-left transition-transform active:scale-[0.99]"
    >
      <div className="mx-auto mb-1.5 h-1.5 w-14 rounded-full bg-[#334155]" />
      <div className="overflow-hidden rounded-[15px] bg-white">
        <img
          src={screenshot.src}
          alt={screenshot.caption}
          loading="lazy"
          className="block h-auto w-full"
        />
      </div>
    </button>

    <p className="mt-2.5 text-center text-[12.5px] font-bold leading-snug text-[#334155]">
      {screenshot.caption}
    </p>
  </div>
);

export const GuidebookModal: React.FC<GuidebookModalProps> = ({ open, onClose }) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [zoomShot, setZoomShot] = useState<ScreenshotInfo | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomShot) setZoomShot(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose, zoomShot]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [slideIdx, open]);

  if (!open) return null;

  const currentSlide = SLIDES[slideIdx];
  const activeSection = guidebookData.sections.find((s) => s.id === currentSlide.id);

  const bodyTextCls =
    fontScale === 'sm'
      ? 'text-[14px] leading-relaxed'
      : fontScale === 'lg'
      ? 'text-[17.5px] leading-[1.7]'
      : 'text-[15.5px] leading-[1.62]';

  const headingTextCls =
    fontScale === 'sm'
      ? 'text-[15px]'
      : fontScale === 'lg'
      ? 'text-[18.5px]'
      : 'text-[16.5px]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guidebook-modal-title"
      onClick={() => {
        if (zoomShot) setZoomShot(null);
        else onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-3 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[88dvh] w-full max-w-[448px] flex-col overflow-hidden rounded-2xl border-2 border-[#0F172A] bg-white"
      >
        {/* Top Modal Header */}
        <header className="flex shrink-0 items-center justify-between gap-2 border-b border-[#E2E8F0] bg-white px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0F172A] bg-[#FACC15] text-[#0F172A]">
              <BookOpenText className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2
                id="guidebook-modal-title"
                className="truncate text-[16px] font-extrabold leading-tight text-[#0F172A]"
              >
                Panduan Aplikasi
              </h2>
              <p className="truncate text-[12px] font-semibold text-[#475569]">
                {guidebookData.meta.version} · Dilengkapi Gambar Layar
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {/* Senior-friendly text size controls */}
            <div
              role="group"
              aria-label="Ukuran huruf panduan"
              className="flex rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-0.5 text-[12px] font-extrabold"
            >
              {(['sm', 'md', 'lg'] as const).map((sz, idx) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontScale(sz)}
                  className={`rounded-md px-2 py-1.5 transition-colors ${
                    fontScale === sz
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
              onClick={onClose}
              aria-label="Tutup panduan"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A] active:bg-[#E2E8F0]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* PDF Action Strip */}
        <div className="shrink-0 border-b border-[#FDE047] bg-[#FEFCE8] px-4 py-2.5">
          <div className="mb-2 flex items-center gap-1.5 text-[12px] font-bold text-[#334155]">
            <FileText className="h-3.5 w-3.5 shrink-0 text-[#0F172A]" />
            <span>Versi Buku PDF (16 Halaman · Dengan Tangkapan Layar)</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={guidebookData.meta.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#0F172A] bg-[#FACC15] py-2.5 text-[13.5px] font-extrabold text-[#0F172A] active:bg-[#EAB308]"
            >
              <ExternalLink className="h-4 w-4 shrink-0" />
              Buka PDF
            </a>
            <a
              href={guidebookData.meta.pdfPath}
              download={guidebookData.meta.pdfFileName}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#0F172A] bg-white py-2.5 text-[13.5px] font-extrabold text-[#0F172A] active:bg-[#F1F5F9]"
            >
              <Download className="h-4 w-4 shrink-0" />
              Unduh PDF
            </a>
          </div>
        </div>

        {/* Horizontal Chapter Pills */}
        <div className="no-scrollbar flex shrink-0 gap-1.5 overflow-x-auto border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
          {SLIDES.map((s, idx) => {
            const active = idx === slideIdx;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlideIdx(idx)}
                className={`shrink-0 rounded-lg border px-3 py-1.5 text-[12.5px] font-extrabold transition-colors ${
                  active
                    ? 'border-[#0F172A] bg-[#0F172A] text-white'
                    : 'border-[#CBD5E1] bg-white text-[#334155]'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Booklet Content */}
        <div ref={bodyRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
          {/* SLIDE 0: OVERVIEW */}
          {currentSlide.id === 'overview' && (
            <>
              <div className="rounded-2xl border-2 border-[#0F172A] bg-[#FACC15] p-4">
                <span className="inline-block rounded-full bg-[#0F172A] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FACC15]">
                  Pengantar
                </span>
                <h3 className="mt-2 text-[20px] font-extrabold leading-snug text-[#0F172A]">
                  {guidebookData.meta.title}
                </h3>
                <p className={`mt-1.5 font-medium text-[#1E293B] ${bodyTextCls}`}>
                  {guidebookData.intro.summary}
                </p>
              </div>

              {guidebookData.navigationOverview.screenshot && (
                <PhoneScreenshotCard
                  screenshot={guidebookData.navigationOverview.screenshot}
                  accent="yellow"
                  onZoom={setZoomShot}
                />
              )}

              <div className="space-y-2.5">
                {guidebookData.intro.highlights.map((hl, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-[#99E6DC] bg-[#E6FAF7] p-3.5"
                  >
                    <div className={`font-extrabold text-[#0F172A] ${headingTextCls}`}>
                      {hl.title}
                    </div>
                    <p className={`mt-1 text-[#1E293B] ${bodyTextCls}`}>{hl.desc}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4">
                <div className={`font-extrabold text-[#0F172A] ${headingTextCls}`}>
                  {guidebookData.navigationOverview.title}
                </div>
                <p className={`text-[#1E293B] ${bodyTextCls}`}>
                  {guidebookData.navigationOverview.lead}
                </p>
                <div className="rounded-xl border border-[#FDE047] bg-[#FEFCE8] p-3">
                  <p className={`font-semibold text-[#0F172A] ${bodyTextCls}`}>
                    {guidebookData.navigationOverview.topBarNote}
                  </p>
                </div>
                <div className="space-y-2 pt-1">
                  {guidebookData.navigationOverview.bottomTabs.map((tab) => (
                    <div
                      key={tab.num}
                      className="flex items-start gap-3 rounded-xl border border-[#CBD5E1] bg-white p-3"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#0F172A] bg-[#FACC15] text-[13px] font-extrabold text-[#0F172A]">
                        {tab.num}
                      </span>
                      <div className="min-w-0">
                        <div className={`font-extrabold text-[#0F172A] ${headingTextCls}`}>
                          Menu {tab.name}
                        </div>
                        <p className={`mt-0.5 text-[#1E293B] ${bodyTextCls}`}>{tab.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* CHAPTER SLIDES */}
          {activeSection && (
            <>
              <div
                className={`rounded-2xl border-2 border-[#0F172A] p-4 ${
                  activeSection.accent === 'yellow' ? 'bg-[#FACC15]' : 'bg-[#BCECE4]'
                }`}
              >
                <span className="inline-block rounded-full bg-[#0F172A] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
                  {activeSection.chapterNum}
                </span>
                <h3 className="mt-2 text-[20px] font-extrabold leading-snug text-[#0F172A]">
                  {activeSection.title}
                </h3>
                <p className={`mt-1.5 font-semibold text-[#1E293B] ${bodyTextCls}`}>
                  {activeSection.dividerSubtitle}
                </p>
              </div>

              {activeSection.screenshot && (
                <PhoneScreenshotCard
                  screenshot={activeSection.screenshot}
                  accent={activeSection.accent === 'yellow' ? 'yellow' : 'teal'}
                  onZoom={setZoomShot}
                />
              )}

              <div className="space-y-3">
                {activeSection.items.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-[#CBD5E1] bg-white p-3.5"
                  >
                    <div className={`font-extrabold text-[#0F172A] ${headingTextCls}`}>
                      {item.title}
                    </div>
                    <p className={`mt-1 text-[#1E293B] ${bodyTextCls}`}>{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4">
                <div className={`mb-2.5 font-extrabold text-[#0F172A] ${headingTextCls}`}>
                  Cara Menggunakan Langkah demi Langkah
                </div>
                <ol className="space-y-2.5">
                  {activeSection.steps.map((st, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#0F172A] text-[12px] font-extrabold text-[#0F172A] ${
                          activeSection.accent === 'yellow' ? 'bg-[#FACC15]' : 'bg-[#CCFBF1]'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className={`text-[#0F172A] ${bodyTextCls}`}>{st}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div
                className={`flex items-start gap-2.5 rounded-xl border p-3.5 ${
                  activeSection.accent === 'yellow'
                    ? 'border-[#FDE047] bg-[#FEFCE8]'
                    : 'border-[#99E6DC] bg-[#E6FAF7]'
                }`}
              >
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#0F172A]" />
                <p className={`font-semibold text-[#0F172A] ${bodyTextCls}`}>
                  {activeSection.tip}
                </p>
              </div>
            </>
          )}

          {/* LAST SLIDE: FAQ */}
          {currentSlide.id === 'faq' && (
            <>
              <div className="rounded-2xl border-2 border-[#0F172A] bg-[#FACC15] p-4">
                <span className="inline-block rounded-full bg-[#0F172A] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FACC15]">
                  Tanya Jawab
                </span>
                <h3 className="mt-2 text-[20px] font-extrabold leading-snug text-[#0F172A]">
                  Pertanyaan yang Sering Ditanyakan
                </h3>
              </div>

              <div className="space-y-3">
                {guidebookData.faq.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-[#CBD5E1] bg-white p-3.5"
                  >
                    <div className={`font-extrabold text-[#0F172A] ${headingTextCls}`}>
                      <span className="mr-2 inline-block rounded-md border border-[#0F172A] bg-[#FACC15] px-1.5 py-0.5 text-[11.5px] font-extrabold">
                        T{i + 1}
                      </span>
                      {item.q}
                    </div>
                    <p className={`mt-1.5 text-[#1E293B] ${bodyTextCls}`}>{item.a}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Bottom Prev/Next Navigation Footer */}
        <footer className="flex shrink-0 items-center justify-between gap-2 border-t border-[#E2E8F0] bg-white px-4 py-3">
          <button
            type="button"
            disabled={slideIdx === 0}
            onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
            className="flex items-center gap-1 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-[13.5px] font-extrabold text-[#0F172A] disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
            Sebelumnya
          </button>

          <span className="text-[12.5px] font-extrabold text-[#475569] tabular-nums">
            {slideIdx + 1} / {SLIDES.length}
          </span>

          <button
            type="button"
            disabled={slideIdx === SLIDES.length - 1}
            onClick={() => setSlideIdx((i) => Math.min(SLIDES.length - 1, i + 1))}
            className="flex items-center gap-1 rounded-xl border border-[#0F172A] bg-[#FACC15] px-3.5 py-2.5 text-[13.5px] font-extrabold text-[#0F172A] disabled:opacity-35"
          >
            Selanjutnya
            <ChevronRight className="h-4 w-4" />
          </button>
        </footer>

        {/* Full-size Screenshot Zoom Overlay */}
        {zoomShot && (
          <div
            onClick={() => setZoomShot(null)}
            className="absolute inset-0 z-10 flex flex-col items-center justify-between bg-[#0F172A]/85 p-4 backdrop-blur-sm"
          >
            <div className="flex w-full items-center justify-between gap-2 text-white">
              <span className="truncate text-[13.5px] font-extrabold">{zoomShot.caption}</span>
              <button
                type="button"
                onClick={() => setZoomShot(null)}
                className="flex shrink-0 items-center gap-1 rounded-xl bg-[#FACC15] px-3 py-1.5 text-[12.5px] font-extrabold text-[#0F172A]"
              >
                <X className="h-4 w-4" />
                Tutup
              </button>
            </div>
            <div
              onClick={(e) => e.stopPropagation()}
              className="my-2 flex min-h-0 flex-1 items-center justify-center overflow-hidden"
            >
              <img
                src={zoomShot.src}
                alt={zoomShot.caption}
                className="max-h-full max-w-full rounded-2xl border-2 border-white object-contain"
              />
            </div>
            <span className="text-[11.5px] font-semibold text-[#CBD5E1]">
              Ketuk di mana saja untuk kembali ke panduan
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
