import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Info,
  Plus,
  RotateCcw,
  Scissors,
  WifiOff,
} from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import { EXTRA_DUAS, MIQAT_DATA, SAI_DATA, TAWAF_DATA } from '../data/worship';
import { useAppStore } from '../store/useAppStore';
import { WorshipStep } from '../types';
import { PrayerCard, TopBar } from './ui';

interface WorshipTabProps {
  step: WorshipStep;
  onChangeStep: (s: WorshipStep) => void;
  onOpenProfile: () => void;
}

const StepHeroBanner: React.FC<{
  badge: string;
  title: string;
  desc: string;
  accent?: 'yellow' | 'teal';
}> = ({ badge, title, desc, accent = 'yellow' }) => (
  <div
    className={`rounded-2xl border p-4 ${
      accent === 'yellow'
        ? 'border-[#FDE047] bg-[#FEFCE8]'
        : 'border-[#99F6E4] bg-[#F0FDF9]'
    }`}
  >
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span
        className={`t-label rounded-md px-2 py-0.5 ${
          accent === 'yellow'
            ? 'bg-[#FACC15] text-[#0F172A]'
            : 'bg-[#CCFBF1] text-[#0F766E]'
        }`}
      >
        {badge}
      </span>
      <span className="t-label flex items-center gap-1 rounded-md bg-white/80 px-2 py-0.5 text-[#334155]">
        <WifiOff className="h-3 w-3" />
        Offline
      </span>
    </div>
    <h2 className="t-h1 mt-2">{title}</h2>
    <p className="t-meta mt-1 text-[#1E293B]">{desc}</p>
  </div>
);

const StepSectionHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="t-h2 border-l-4 border-[#FACC15] pl-3 pt-1">{children}</h3>
);

export const WorshipTab: React.FC<WorshipTabProps> = ({ step, onChangeStep, onOpenProfile }) => {
  const { state, setTawafRound, setSaiLap } = useAppStore();
  const t = UI_TEXT[state.lang].worship;

  const [selectedRound, setSelectedRound] = useState<number>(Math.max(1, state.tawafRound || 1));
  const [showSurahs, setShowSurahs] = useState(false);

  const steps: { id: WorshipStep; num: number; label: string }[] = [
    { id: 'miqat', num: 1, label: t.steps.miqat },
    { id: 'tawaf', num: 2, label: t.steps.tawaf },
    { id: 'sai', num: 3, label: t.steps.sai },
    { id: 'tahallul', num: 4, label: t.steps.tahallul },
  ];

  const activeRoundData = TAWAF_DATA.rounds[selectedRound - 1];
  const lapStatus =
    state.saiLap === 0
      ? 'Belum dimulai · Mulai dari Shafa'
      : state.saiLap === 7
      ? 'Selesai 7 lintasan · Lanjut Tahallul'
      : state.saiLap % 2 === 1
      ? `Lintasan ${state.saiLap}: Shafa → Marwah`
      : `Lintasan ${state.saiLap}: Marwah → Shafa`;

  return (
    <div>
      <TopBar
        title={t.title}
        subtitle="4 Rukun Umrah · Siap Pakai Offline"
        onOpenProfile={onOpenProfile}
      />

      {/* Direct 4-Step Rukun Stepper Bar */}
      <div className="sticky top-[76px] z-10 border-b border-[#E2E8F0] bg-white px-4 py-2.5">
        <div className="grid grid-cols-4 gap-1.5">
          {steps.map((s) => {
            const active = s.id === step;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  onChangeStep(s.id);
                  window.scrollTo({ top: 0, behavior: 'instant' });
                }}
                className={`flex flex-col items-center rounded-xl border py-1.5 transition-colors ${
                  active
                    ? 'border-[#0F172A] bg-[#FACC15] text-[#0F172A]'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
                }`}
              >
                <span className="text-[10px] font-extrabold opacity-75">Rukun {s.num}</span>
                <span className="text-[12px] font-extrabold">{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4 px-4 pb-8 pt-4">
        {/* ==================== STEP 1: MIQAT & IHRAM ==================== */}
        {step === 'miqat' && (
          <>
            <StepHeroBanner
              badge="Rukun 01 · Persiapan & Niat"
              title="Miqat & Niat Ihram"
              desc="Tentukan lokasi miqat sesuai rute perjalanan, lakukan persiapan ihram, lalu ucapkan niat umrah & perbanyak Talbiyah."
              accent="yellow"
            />

            <StepSectionHeading>Lokasi Miqat Sesuai Rute</StepSectionHeading>
            <div className="grid grid-cols-1 gap-2.5">
              {MIQAT_DATA.routes.map((r) => (
                <div key={r.route} className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
                  <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
                    <div className="t-label text-[#0F766E]">{r.route}</div>
                    <div className="t-h3 mt-0.5">{r.place}</div>
                  </div>
                  <p className="t-body px-4 py-3 text-[#334155]">{r.detail}</p>
                </div>
              ))}
            </div>

            <StepSectionHeading>4 Langkah Persiapan Ihram</StepSectionHeading>
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
              <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
                <div className="t-label">Urutan Sebelum Berniat</div>
              </div>
              <ol className="t-body divide-y divide-[#F1F5F9] px-4 py-1">
                {MIQAT_DATA.steps.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-3 py-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#0F172A] bg-[#FACC15] text-[12px] font-extrabold text-[#0F172A] tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="min-w-0 flex-1">{s}</span>
                  </li>
                ))}
              </ol>
            </div>

            <StepSectionHeading>Bacaan Niat &amp; Talbiyah</StepSectionHeading>
            <PrayerCard prayer={MIQAT_DATA.niat} roleLabel="Wajib Diucapkan di Miqat" highlight />
            <PrayerCard prayer={MIQAT_DATA.talbiyah} roleLabel="Dibaca Sepanjang Perjalanan" />

            <button
              type="button"
              onClick={() => {
                onChangeStep('tawaf');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#0F172A] bg-[#1E293B] py-3.5 text-[14px] font-extrabold text-white active:bg-[#0F172A]"
            >
              <span>Lanjut Rukun 2: Tawaf</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* ==================== STEP 2: TAWAF ==================== */}
        {step === 'tawaf' && (
          <>
            <StepHeroBanner
              badge="Rukun 02 · 7 Putaran Ka’bah"
              title="Panduan & Penghitung Tawaf"
              desc="Kelilingi Ka’bah 7 kali berlawanan arah jarum jam mulai dari garis Hajar Aswad. Ketuk +1 setiap selesai 1 putaran."
              accent="yellow"
            />

            {/* Interactive Counter */}
            <div className="rounded-2xl border-2 border-[#0F172A] bg-[#FEFCE8] p-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="t-label text-[#854D0E]">Penghitung Putaran Tawaf</div>
                  <div className="mt-1 text-[30px] font-extrabold leading-none text-[#0F172A] tabular-nums">
                    {state.tawafRound}
                    <span className="text-[18px] font-bold text-[#64748B]"> / 7</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTawafRound(0);
                      setSelectedRound(1);
                    }}
                    aria-label="Reset putaran tawaf"
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#CBD5E1] bg-white text-[#334155] active:bg-[#F1F5F9]"
                  >
                    <RotateCcw className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = Math.min(7, state.tawafRound + 1);
                      setTawafRound(next);
                      setSelectedRound(next);
                    }}
                    disabled={state.tawafRound >= 7}
                    className="flex h-12 min-w-[82px] items-center justify-center gap-1 rounded-xl border border-[#0F172A] bg-[#FACC15] px-4 text-[17px] font-extrabold text-[#0F172A] active:bg-[#EAB308] disabled:opacity-40"
                  >
                    <Plus className="h-5 w-5 stroke-[3]" />1
                  </button>
                </div>
              </div>

              <div className="mt-3.5">
                <div className="t-label mb-1.5 text-[#475569]">Pilih Doa Putaran 1 – 7</div>
                <div className="grid grid-cols-7 gap-1.5">
                  {TAWAF_DATA.rounds.map((r) => {
                    const isSelected = selectedRound === r.round;
                    const isDone = state.tawafRound >= r.round;
                    return (
                      <button
                        key={r.round}
                        type="button"
                        onClick={() => setSelectedRound(r.round)}
                        className={`rounded-lg border py-2 text-[13px] font-extrabold tabular-nums ${
                          isSelected
                            ? 'border-[#0F172A] bg-[#0F172A] text-white'
                            : isDone
                            ? 'border-[#EAB308] bg-[#FACC15] text-[#0F172A]'
                            : 'border-[#CBD5E1] bg-white text-[#334155]'
                        }`}
                      >
                        {r.round}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Active Round Prayer Card */}
            <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white">
              <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="rounded-md border border-[#0F172A] bg-[#FACC15] px-2.5 py-0.5 text-[12px] font-extrabold text-[#0F172A]">
                    Putaran {activeRoundData.round} · {activeRoundData.theme}
                  </span>
                  <span className="t-meta break-words font-semibold">{activeRoundData.source}</span>
                </div>
              </div>

              <div className="space-y-3 p-4">
                <p className="font-arabic break-words rounded-xl border border-[#E2E8F0] bg-[#FFFEFA] px-4 py-3.5 text-[1.68rem] text-[#0F172A]">
                  {activeRoundData.arabic}
                </p>

                <div className="space-y-2">
                  <div>
                    <div className="t-label mb-0.5 text-[#64748B]">Bacaan Latin</div>
                    <p className="break-words text-[14.5px] font-semibold leading-relaxed text-[#0F172A]">
                      {activeRoundData.latin}
                    </p>
                  </div>
                  <div>
                    <div className="t-label mb-0.5 text-[#64748B]">Arti</div>
                    <p className="t-body break-words text-[#334155]">“{activeRoundData.translation}”</p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#99F6E4] bg-[#F0FDF9] px-3.5 py-2.5">
                  <div className="t-label mb-0.5 text-[#0F766E]">Fokus Doa Putaran Ini</div>
                  <p className="t-meta break-words text-[#1E293B]">{activeRoundData.extra}</p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#475569]" />
              <p className="t-meta text-[#334155]">{TAWAF_DATA.disclaimer}</p>
            </div>

            <StepSectionHeading>Doa Rangkaian Tawaf</StepSectionHeading>
            <PrayerCard prayer={TAWAF_DATA.enterMosque} roleLabel="Saat Masuk Masjidil Haram" />
            <PrayerCard prayer={TAWAF_DATA.startHajarAswad} roleLabel="Setiap Lewat Hajar Aswad" />
            <PrayerCard
              prayer={TAWAF_DATA.rukunYamani}
              roleLabel="Dibaca di Setiap Putaran (Sunnah)"
              highlight
            />
            <PrayerCard
              prayer={TAWAF_DATA.afterTawaf.maqamIbrahim}
              roleLabel="Setelah Putaran ke-7"
            />

            <StepSectionHeading>Shalat Sunnah 2 Rakaat Setelah Tawaf</StepSectionHeading>
            <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white">
              <button
                type="button"
                onClick={() => setShowSurahs((v) => !v)}
                className="flex w-full items-center justify-between gap-3 bg-[#F8FAFC] px-4 py-3.5 text-left"
              >
                <div className="min-w-0">
                  <div className="t-label text-[#0F766E]">Bacaan Surah Sunnah</div>
                  <div className="t-h3 mt-0.5">Al-Fatihah, Al-Kafirun &amp; Al-Ikhlas</div>
                  <div className="t-meta mt-0.5">
                    Ketuk untuk {showSurahs ? 'menyembunyikan' : 'membuka'} teks Arab &amp; latin
                  </div>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#CBD5E1] bg-white text-[#0F172A]">
                  {showSurahs ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </span>
              </button>
              {showSurahs && (
                <div className="divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                  {TAWAF_DATA.afterTawaf.surahs.map((surah) => (
                    <div key={surah.name} className="space-y-2.5 p-4">
                      <div className="t-h3">{surah.name}</div>
                      <p className="font-arabic break-words rounded-xl border border-[#E2E8F0] bg-[#FFFEFA] px-3.5 py-3 text-[1.5rem] text-[#0F172A]">
                        {surah.arabic}
                      </p>
                      <p className="t-meta break-words leading-relaxed text-[#334155]">
                        {surah.latin}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <PrayerCard
              prayer={TAWAF_DATA.afterTawaf.afterSalat}
              roleLabel="Penutup Shalat Tawaf"
            />

            <button
              type="button"
              onClick={() => {
                onChangeStep('sai');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#0F172A] bg-[#1E293B] py-3.5 text-[14px] font-extrabold text-white active:bg-[#0F172A]"
            >
              <span>Lanjut Rukun 3: Sa’i</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* ==================== STEP 3: SA'I ==================== */}
        {step === 'sai' && (
          <>
            <StepHeroBanner
              badge="Rukun 03 · 7 Lintasan"
              title="Panduan & Penghitung Sa’i"
              desc="Berjalan dari bukit Shafa menuju Marwah sebanyak 7 kali lintasan (ganjil ke Marwah, genap ke Shafa, selesai di Marwah)."
              accent="teal"
            />

            {/* Visual Shafa - Marwah Diagram */}
            <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white">
              <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
                <div className="t-label">Bagan Arah Lintasan Sa’i</div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="rounded-xl border border-[#0F172A] bg-[#FEFCE8] px-3 py-2 text-center">
                    <div className="text-[13px] font-extrabold text-[#0F172A]">SHAFA</div>
                    <div className="t-meta text-[11px] font-bold">Mulai (1, 3, 5, 7)</div>
                  </div>
                  <div className="flex flex-1 flex-col items-center">
                    <span className="t-label text-[10px] text-[#0F766E]">Lampu Hijau</span>
                    <div className="my-1 w-full border-t-2 border-dashed border-[#0D9488]" />
                    <span className="text-[11px] font-semibold text-[#475569]">Pria lari kecil</span>
                  </div>
                  <div className="rounded-xl border border-[#CBD5E1] bg-[#F1F5F9] px-3 py-2 text-center">
                    <div className="text-[13px] font-extrabold text-[#0F172A]">MARWAH</div>
                    <div className="t-meta text-[11px] font-bold">Balik (2, 4, 6)</div>
                  </div>
                </div>
                <p className="t-meta mt-3 rounded-lg bg-[#F8FAFC] px-3 py-2 text-center font-semibold text-[#334155]">
                  Lintasan ke-7 berakhir di bukit <strong className="text-[#0F172A]">Marwah</strong>, lalu langsung Tahallul.
                </p>
              </div>
            </div>

            {/* Interactive Sa'i Lap Counter */}
            <div className="rounded-2xl border-2 border-[#0F172A] bg-[#FEFCE8] p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="t-label text-[#854D0E]">Penghitung Lintasan Sa’i</div>
                  <div className="mt-1 text-[30px] font-extrabold leading-none text-[#0F172A] tabular-nums">
                    {state.saiLap}
                    <span className="text-[18px] font-bold text-[#64748B]"> / 7</span>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSaiLap(0)}
                    aria-label="Reset lintasan sa'i"
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#CBD5E1] bg-white text-[#334155] active:bg-[#F1F5F9]"
                  >
                    <RotateCcw className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSaiLap(Math.min(7, state.saiLap + 1))}
                    disabled={state.saiLap >= 7}
                    className="flex h-12 min-w-[82px] items-center justify-center gap-1 rounded-xl border border-[#0F172A] bg-[#FACC15] px-4 text-[17px] font-extrabold text-[#0F172A] active:bg-[#EAB308] disabled:opacity-40"
                  >
                    <Plus className="h-5 w-5 stroke-[3]" />1
                  </button>
                </div>
              </div>

              <div className="mt-3 rounded-xl border border-[#FDE047] bg-white px-3.5 py-2 text-[13px] font-extrabold text-[#0F172A]">
                {lapStatus}
              </div>

              {/* 7-lap visual indicator strip */}
              <div className="mt-2.5 grid grid-cols-7 gap-1.5">
                {[1, 2, 3, 4, 5, 6, 7].map((lap) => {
                  const isDone = state.saiLap >= lap;
                  return (
                    <button
                      key={lap}
                      type="button"
                      onClick={() => setSaiLap(lap)}
                      className={`rounded-lg border py-1.5 text-[12px] font-extrabold tabular-nums ${
                        state.saiLap === lap
                          ? 'border-[#0F172A] bg-[#0F172A] text-white'
                          : isDone
                          ? 'border-[#EAB308] bg-[#FACC15] text-[#0F172A]'
                          : 'border-[#CBD5E1] bg-white text-[#475569]'
                      }`}
                    >
                      {lap}
                    </button>
                  );
                })}
              </div>
            </div>

            <StepSectionHeading>Urutan Bacaan Doa Sa’i</StepSectionHeading>
            {SAI_DATA.steps.map((s, i) => (
              <PrayerCard
                key={i}
                prayer={s}
                roleLabel={`Tahap ${i + 1} dari ${SAI_DATA.steps.length}`}
                highlight={i === 1}
              />
            ))}

            <button
              type="button"
              onClick={() => {
                onChangeStep('tahallul');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#0F172A] bg-[#1E293B] py-3.5 text-[14px] font-extrabold text-white active:bg-[#0F172A]"
            >
              <span>Lanjut Rukun 4: Tahallul</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* ==================== STEP 4: TAHALLUL & DOA PENUTUP ==================== */}
        {step === 'tahallul' && (
          <>
            <StepHeroBanner
              badge="Rukun 04 · Penutup Ibadah Umrah"
              title="Tahallul & Doa Penutup"
              desc="Mencukur atau memotong rambut sebagai tanda selesainya seluruh rangkaian umrah dan halal kembali dari larangan ihram."
              accent="yellow"
            />

            <StepSectionHeading>Ketentuan Potong Rambut</StepSectionHeading>
            <div className="grid grid-cols-1 gap-2.5">
              <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white">
                <div className="flex items-center gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
                  <Scissors className="h-4 w-4 text-[#0F172A]" />
                  <span className="t-h3">Jamaah Pria</span>
                </div>
                <p className="t-body px-4 py-3 text-[#334155]">
                  Disunnahkan mencukur habis (gundul — paling utama), atau memendekkan seluruh
                  bagian rambut secara merata (bukan hanya beberapa helai di satu titik).
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white">
                <div className="flex items-center gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
                  <Scissors className="h-4 w-4 text-[#0F766E]" />
                  <span className="t-h3">Jamaah Wanita</span>
                </div>
                <p className="t-body px-4 py-3 text-[#334155]">
                  Cukup mengumpulkan ujung rambut lalu memotongnya sepanjang{' '}
                  <strong className="text-[#0F172A]">satu ruas jari (± 1–2 cm)</strong>. Bisa
                  dilakukan di area Marwah atau di kamar hotel.
                </p>
              </div>
            </div>

            <StepSectionHeading>Bacaan Doa Penutup</StepSectionHeading>
            <PrayerCard prayer={EXTRA_DUAS.tahallul} roleLabel="Saat Selesai Tahallul" highlight />
            <PrayerCard prayer={EXTRA_DUAS.zamzam} roleLabel="Saat Minum Air Zamzam" />
            <PrayerCard prayer={EXTRA_DUAS.leaveMosque} roleLabel="Saat Keluar Masjidil Haram" />
          </>
        )}
      </div>
    </div>
  );
};
