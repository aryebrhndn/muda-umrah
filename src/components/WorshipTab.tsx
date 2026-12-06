import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, RotateCcw } from 'lucide-react';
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
      ? 'Belum dimulai'
      : state.saiLap === 7
      ? 'Selesai · Lanjut Tahallul'
      : state.saiLap % 2 === 1
      ? `Lintasan ${state.saiLap}: Shafa → Marwah`
      : `Lintasan ${state.saiLap}: Marwah → Shafa`;

  return (
    <div>
      <TopBar title={t.title} onOpenProfile={onOpenProfile} />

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
                className={`flex flex-col items-center rounded-lg border py-1.5 transition-colors ${
                  active
                    ? 'border-[#FDE047] bg-[#FACC15] text-[#0F172A]'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
                }`}
              >
                <span className="text-[10px] font-extrabold opacity-70">{s.num}</span>
                <span className="text-[11.5px] font-extrabold">{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4 px-4 pb-8 pt-4">
        {/* STEP 1: MIQAT & IHRAM */}
        {step === 'miqat' && (
          <>
            <div className="grid grid-cols-1 gap-2.5">
              {MIQAT_DATA.routes.map((r) => (
                <div key={r.route} className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    {r.route}
                  </div>
                  <div className="mt-0.5 text-[14px] font-extrabold text-[#0F172A]">{r.place}</div>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#475569]">{r.detail}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="mb-3 text-[13px] font-bold text-[#0F172A]">4 Langkah Ihram</div>
              <ol className="space-y-2.5 text-[13px] leading-relaxed text-[#334155]">
                {MIQAT_DATA.steps.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#FACC15] text-[11px] font-extrabold text-[#0F172A]">
                      {idx + 1}
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </div>

            <PrayerCard prayer={MIQAT_DATA.niat} highlight />
            <PrayerCard prayer={MIQAT_DATA.talbiyah} />

            <button
              type="button"
              onClick={() => {
                onChangeStep('tawaf');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="w-full rounded-xl bg-[#334155] py-3.5 text-[13.5px] font-extrabold text-white"
            >
              Lanjut 2. Tawaf →
            </button>
          </>
        )}

        {/* STEP 2: TAWAF */}
        {step === 'tawaf' && (
          <>
            <div className="rounded-xl border border-[#FDE047] bg-[#FEFCE8] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    Putaran Tawaf
                  </div>
                  <div className="mt-0.5 text-[28px] font-extrabold text-[#0F172A] tabular-nums">
                    {state.tawafRound}
                    <span className="text-[16px] font-bold text-[#64748B]">/7</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTawafRound(0);
                      setSelectedRound(1);
                    }}
                    aria-label="Reset"
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#CBD5E1] bg-white text-[#475569]"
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
                    className="flex h-12 min-w-[78px] items-center justify-center gap-1 rounded-xl bg-[#FACC15] px-4 text-[16px] font-extrabold text-[#0F172A] disabled:opacity-40"
                  >
                    <Plus className="h-5 w-5 stroke-[3]" />1
                  </button>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-7 gap-1.5">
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
                          ? 'border-[#334155] bg-[#334155] text-white'
                          : isDone
                          ? 'border-[#FDE047] bg-[#FACC15] text-[#0F172A]'
                          : 'border-[#E2E8F0] bg-white text-[#475569]'
                      }`}
                    >
                      {r.round}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="rounded-md bg-[#FACC15] px-2 py-0.5 text-[11px] font-extrabold text-[#0F172A]">
                  Putaran {activeRoundData.round} · {activeRoundData.theme}
                </span>
                <span className="text-[11px] font-semibold text-[#64748B]">{activeRoundData.source}</span>
              </div>
              <p className="font-arabic my-3 rounded-lg border border-[#E2E8F0] bg-[#FFFEFA] px-3 py-3 text-[1.6rem] text-[#0F172A]">
                {activeRoundData.arabic}
              </p>
              <p className="mb-1.5 text-[13px] font-semibold leading-relaxed text-[#334155]">
                {activeRoundData.latin}
              </p>
              <p className="text-[13px] leading-relaxed text-[#475569]">“{activeRoundData.translation}”</p>
              <p className="mt-2.5 border-t border-[#E2E8F0] pt-2 text-[12px] text-[#64748B]">
                {activeRoundData.extra}
              </p>
            </div>

            <p className="rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[12px] leading-relaxed text-[#475569]">
              {TAWAF_DATA.disclaimer}
            </p>

            <PrayerCard prayer={TAWAF_DATA.enterMosque} />
            <PrayerCard prayer={TAWAF_DATA.startHajarAswad} />
            <PrayerCard prayer={TAWAF_DATA.rukunYamani} highlight />
            <PrayerCard prayer={TAWAF_DATA.afterTawaf.maqamIbrahim} />

            <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
              <button
                type="button"
                onClick={() => setShowSurahs((v) => !v)}
                className="flex w-full items-center justify-between px-4 py-3.5 text-left"
              >
                <div>
                  <div className="text-[14px] font-bold text-[#0F172A]">Shalat 2 Rakaat Setelah Tawaf</div>
                  <div className="text-[12px] text-[#64748B]">Al-Fatihah, Al-Kafirun & Al-Ikhlas</div>
                </div>
                {showSurahs ? (
                  <ChevronUp className="h-4 w-4 text-[#64748B]" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#64748B]" />
                )}
              </button>
              {showSurahs && (
                <div className="space-y-4 border-t border-[#E2E8F0] p-4">
                  {TAWAF_DATA.afterTawaf.surahs.map((surah) => (
                    <div key={surah.name} className="space-y-2">
                      <div className="text-[12.5px] font-bold text-[#334155]">{surah.name}</div>
                      <p className="font-arabic rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-[1.45rem] text-[#0F172A]">
                        {surah.arabic}
                      </p>
                      <p className="text-[12.5px] leading-relaxed text-[#475569]">{surah.latin}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <PrayerCard prayer={TAWAF_DATA.afterTawaf.afterSalat} />

            <button
              type="button"
              onClick={() => {
                onChangeStep('sai');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="w-full rounded-xl bg-[#334155] py-3.5 text-[13.5px] font-extrabold text-white"
            >
              Lanjut 3. Sa’i →
            </button>
          </>
        )}

        {/* STEP 3: SA'I */}
        {step === 'sai' && (
          <>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
              <div className="flex items-center justify-between text-[12px] font-extrabold">
                <div className="rounded-lg border border-[#FDE047] bg-[#FEFCE8] px-2.5 py-1.5 text-[#0F172A]">
                  SHAFA <span className="font-semibold text-[#64748B]">(1,3,5,7)</span>
                </div>
                <div className="mx-2 flex-1 border-t-2 border-dashed border-[#CBD5E1]" />
                <div className="rounded-lg border border-[#CBD5E1] bg-[#F1F5F9] px-2.5 py-1.5 text-[#0F172A]">
                  MARWAH <span className="font-semibold text-[#64748B]">(2,4,6)</span>
                </div>
              </div>
              <div className="mt-2 text-center text-[11.5px] font-medium text-[#64748B]">
                Lampu hijau: pria lari kecil (raml) · selesai di Marwah (7)
              </div>
            </div>

            <div className="rounded-xl border border-[#FDE047] bg-[#FEFCE8] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                    Lintasan Sa’i
                  </div>
                  <div className="mt-0.5 text-[28px] font-extrabold text-[#0F172A] tabular-nums">
                    {state.saiLap}
                    <span className="text-[16px] font-bold text-[#64748B]">/7</span>
                  </div>
                  <div className="text-[12.5px] font-bold text-[#334155]">{lapStatus}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSaiLap(0)}
                    aria-label="Reset"
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#CBD5E1] bg-white text-[#475569]"
                  >
                    <RotateCcw className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSaiLap(Math.min(7, state.saiLap + 1))}
                    disabled={state.saiLap >= 7}
                    className="flex h-12 min-w-[78px] items-center justify-center gap-1 rounded-xl bg-[#FACC15] px-4 text-[16px] font-extrabold text-[#0F172A] disabled:opacity-40"
                  >
                    <Plus className="h-5 w-5 stroke-[3]" />1
                  </button>
                </div>
              </div>
            </div>

            {SAI_DATA.steps.map((s, i) => (
              <PrayerCard key={i} prayer={s} highlight={i === 1} />
            ))}

            <button
              type="button"
              onClick={() => {
                onChangeStep('tahallul');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="w-full rounded-xl bg-[#334155] py-3.5 text-[13.5px] font-extrabold text-white"
            >
              Lanjut 4. Tahallul →
            </button>
          </>
        )}

        {/* STEP 4: TAHALLUL & DOA PENUTUP */}
        {step === 'tahallul' && (
          <>
            <PrayerCard prayer={EXTRA_DUAS.tahallul} highlight />
            <PrayerCard prayer={EXTRA_DUAS.zamzam} />
            <PrayerCard prayer={EXTRA_DUAS.leaveMosque} />
          </>
        )}
      </div>
    </div>
  );
};
