import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ExternalLink, Plus, Power, PowerOff, RotateCcw, Trash2 } from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import { PRODUCT_CATEGORIES, RECOMMENDED_PRODUCTS } from '../data/products';
import { formatIDR, useAppStore } from '../store/useAppStore';
import {
  ChecklistItem,
  ChecklistSub,
  FinanceSub,
  PlanSection,
  ScheduleSub,
  ToolsSub,
} from '../types';
import { ExpensesPanel } from './ExpensesView';
import { ProgressBar, SectionLabel, SegmentedControl, TopBar } from './ui';

interface PrepareTabProps {
  section: PlanSection;
  checklistSub: ChecklistSub;
  financeSub: FinanceSub;
  scheduleSub: ScheduleSub;
  toolsSub: ToolsSub;
  onChangeSection: (s: PlanSection) => void;
  onChangeChecklistSub: (s: ChecklistSub) => void;
  onChangeFinanceSub: (s: FinanceSub) => void;
  onChangeScheduleSub: (s: ScheduleSub) => void;
  onChangeToolsSub: (s: ToolsSub) => void;
  onOpenProfile: () => void;
}

/* ---------- Inline Checklist Panel ---------- */
const ChecklistPanel: React.FC<{
  items: ChecklistItem[];
  onToggle: (id: string) => void;
  onAdd: (category: string, label: string) => void;
  onDelete: (id: string) => void;
  onReset: () => void;
}> = ({ items, onToggle, onAdd, onDelete, onReset }) => {
  const [addingCat, setAddingCat] = useState<string | null>(null);
  const [newLabel, setNewLabel] = useState('');

  const categories = useMemo(() => Array.from(new Set(items.map((i) => i.category))), [items]);
  const doneCount = items.filter((i) => i.checked).length;
  const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3">
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex justify-between text-[12px]">
            <span className="font-bold text-[#0F172A] tabular-nums">
              {doneCount}/{items.length} selesai
            </span>
            <span className="font-extrabold text-[#334155] tabular-nums">{pct}%</span>
          </div>
          <ProgressBar percent={pct} />
        </div>
        <button
          type="button"
          onClick={() => {
            if (doneCount > 0 && window.confirm('Reset centang ini?')) onReset();
          }}
          aria-label="Reset"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {categories.map((cat) => {
        const catItems = items.filter((i) => i.category === cat);
        const catDone = catItems.filter((i) => i.checked).length;
        return (
          <section key={cat}>
            <SectionLabel
              right={
                <button
                  type="button"
                  onClick={() => {
                    setAddingCat(addingCat === cat ? null : cat);
                    setNewLabel('');
                  }}
                  className="flex items-center gap-0.5 text-[11px] font-bold text-[#334155]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Tambah
                </button>
              }
            >
              {cat} ({catDone}/{catItems.length})
            </SectionLabel>

            {addingCat === cat && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newLabel.trim()) return;
                  onAdd(cat, newLabel);
                  setNewLabel('');
                  setAddingCat(null);
                }}
                className="mb-2 flex gap-2"
              >
                <input
                  type="text"
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  placeholder={`Item baru di ${cat}...`}
                  className="flex-1 rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-[13px] outline-none focus:border-[#334155]"
                  autoFocus
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#FACC15] px-3.5 py-2 text-[12.5px] font-bold text-[#0F172A]"
                >
                  Simpan
                </button>
              </form>
            )}

            <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
              {catItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3 px-3.5 py-2.5">
                  <button
                    type="button"
                    onClick={() => onToggle(item.id)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                        item.checked
                          ? 'border-[#FACC15] bg-[#FACC15] text-[#0F172A]'
                          : 'border-[#CBD5E1] bg-white'
                      }`}
                    >
                      {item.checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                    </span>
                    <span
                      className={`text-[13.5px] ${
                        item.checked ? 'text-[#94A3B8] line-through' : 'font-medium text-[#0F172A]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                  {item.isCustom && (
                    <button
                      type="button"
                      onClick={() => onDelete(item.id)}
                      aria-label="Hapus"
                      className="p-1 text-[#94A3B8] hover:text-[#334155]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

/* ---------- Inline Timeline Panel ---------- */
const TimelinePanel: React.FC = () => {
  const { state, toggleTimeline, resetTimeline } = useAppStore();
  const milestones = useMemo(
    () => Array.from(new Set(state.timeline.map((t) => t.milestone))),
    [state.timeline]
  );
  const done = state.timeline.filter((t) => t.checked).length;
  const pct = Math.round((done / state.timeline.length) * 100);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3">
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex justify-between text-[12px]">
            <span className="font-bold text-[#0F172A] tabular-nums">
              {done}/{state.timeline.length} selesai
            </span>
            <span className="font-extrabold text-[#334155] tabular-nums">{pct}%</span>
          </div>
          <ProgressBar percent={pct} />
        </div>
        <button
          type="button"
          onClick={() => {
            if (done > 0 && window.confirm('Reset timeline?')) resetTimeline();
          }}
          aria-label="Reset"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {milestones.map((ms) => {
        const list = state.timeline.filter((t) => t.milestone === ms);
        return (
          <section key={ms}>
            <SectionLabel>{ms}</SectionLabel>
            <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
              {list.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleTimeline(item.id)}
                  className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left"
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      item.checked
                        ? 'border-[#FACC15] bg-[#FACC15] text-[#0F172A]'
                        : 'border-[#CBD5E1] bg-white'
                    }`}
                  >
                    {item.checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </span>
                  <span
                    className={`text-[13.5px] ${
                      item.checked ? 'text-[#94A3B8] line-through' : 'font-medium text-[#0F172A]'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

/* ---------- Inline Cost Calculator ---------- */
const CostPanel: React.FC<{ onGoSavings: () => void }> = ({ onGoSavings }) => {
  const { state, updateCost, updateSavingsPlan } = useAppStore();
  const c = state.cost;
  const [savedNotice, setSavedNotice] = useState(false);

  const totalNights = c.madinahNights + c.makkahNights;
  const flightTotal = c.flightPerPerson * c.pilgrims;
  const hotelTotal = c.madinahHotelPerNight * c.madinahNights + c.makkahHotelPerNight * c.makkahNights;
  const visaTotal = c.visaPerPerson * c.pilgrims;
  const foodTotal = c.foodPerDayPerPerson * Math.max(1, totalNights) * c.pilgrims;
  const grandTotal = flightTotal + hotelTotal + visaTotal + c.transportTotal + foodTotal + c.souvenirTotal;
  const perPerson = c.pilgrims > 0 ? grandTotal / c.pilgrims : grandTotal;

  const numField = (label: string, value: number, key: keyof typeof c) => (
    <label className="block">
      <span className="mb-1 block text-[11.5px] font-semibold text-[#475569]">{label}</span>
      <input
        type="number"
        inputMode="numeric"
        value={value}
        onChange={(e) => updateCost({ [key]: Math.max(0, Number(e.target.value) || 0) })}
        className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[13.5px] font-bold text-[#0F172A] tabular-nums outline-none focus:border-[#475569] focus:bg-white"
      />
    </label>
  );

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#FDE047] bg-[#FEFCE8] p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              Total ({c.pilgrims} orang · {totalNights} malam)
            </div>
            <div className="mt-0.5 text-[22px] font-extrabold text-[#0F172A] tabular-nums">
              {formatIDR(grandTotal)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Per Orang</div>
            <div className="mt-0.5 text-[15px] font-extrabold text-[#334155] tabular-nums">
              {formatIDR(perPerson)}
            </div>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 border-t border-[#FDE047] pt-2.5 text-[12px] text-[#334155] tabular-nums">
          <div className="flex justify-between"><span>Tiket</span><b>{formatIDR(flightTotal)}</b></div>
          <div className="flex justify-between"><span>Hotel</span><b>{formatIDR(hotelTotal)}</b></div>
          <div className="flex justify-between"><span>Visa</span><b>{formatIDR(visaTotal)}</b></div>
          <div className="flex justify-between"><span>Transport</span><b>{formatIDR(c.transportTotal)}</b></div>
          <div className="flex justify-between"><span>Makan</span><b>{formatIDR(foodTotal)}</b></div>
          <div className="flex justify-between"><span>Oleh-oleh</span><b>{formatIDR(c.souvenirTotal)}</b></div>
        </div>

        <button
          type="button"
          onClick={() => {
            updateSavingsPlan({ targetAmount: Math.round(grandTotal) });
            setSavedNotice(true);
            setTimeout(() => {
              setSavedNotice(false);
              onGoSavings();
            }, 350);
          }}
          className="mt-3 w-full rounded-lg bg-[#334155] py-2 text-[12px] font-bold text-white"
        >
          {savedNotice ? 'Disimpan ke Target Nabung ✓' : 'Jadikan Target Nabung'}
        </button>
      </div>

      <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
        <div className="mb-2 text-[12px] font-bold text-[#334155]">Jumlah Jamaah</div>
        <div className="grid grid-cols-6 gap-1.5">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => updateCost({ pilgrims: n })}
              className={`rounded-lg border py-2 text-[13.5px] font-extrabold tabular-nums ${
                c.pilgrims === n
                  ? 'border-[#FDE047] bg-[#FACC15] text-[#0F172A]'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 rounded-xl border border-[#E2E8F0] bg-white p-3.5">
        {numField('Tiket PP / orang (Rp)', c.flightPerPerson, 'flightPerPerson')}
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2">
            {numField('Hotel Madinah / malam', c.madinahHotelPerNight, 'madinahHotelPerNight')}
          </div>
          {numField('Malam', c.madinahNights, 'madinahNights')}
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2">
            {numField('Hotel Makkah / malam', c.makkahHotelPerNight, 'makkahHotelPerNight')}
          </div>
          {numField('Malam', c.makkahNights, 'makkahNights')}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {numField('Visa / orang', c.visaPerPerson, 'visaPerPerson')}
          {numField('Transport total', c.transportTotal, 'transportTotal')}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {numField('Makan / hari / orang', c.foodPerDayPerPerson, 'foodPerDayPerPerson')}
          {numField('Oleh-oleh total', c.souvenirTotal, 'souvenirTotal')}
        </div>
      </div>
    </div>
  );
};

/* ---------- Unified Savings Calculator + Deposit Tracker ---------- */
const SavingsPanel: React.FC = () => {
  const { state, updateSavingsPlan, addSavingEntry, deleteSavingEntry } = useAppStore();
  const [depositAmt, setDepositAmt] = useState('');
  const [depositNote, setDepositNote] = useState('');

  const s = state.savings;
  const entriesSum = s.entries.reduce((acc, e) => acc + e.amount, 0);
  const totalCollected = s.initialCollected + entriesSum;
  const remaining = Math.max(0, s.targetAmount - totalCollected);
  const pct = s.targetAmount > 0 ? Math.min(100, Math.round((totalCollected / s.targetAmount) * 100)) : 0;
  const monthsNeeded = remaining === 0 ? 0 : s.monthlyPlan > 0 ? Math.ceil(remaining / s.monthlyPlan) : null;

  const targetDateLabel = useMemo(() => {
    if (monthsNeeded === null) return '-';
    if (monthsNeeded === 0) return 'Target tercapai';
    const d = new Date();
    d.setMonth(d.getMonth() + monthsNeeded);
    return d.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  }, [monthsNeeded]);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#FDE047] bg-[#FEFCE8] p-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              Estimasi Berangkat
            </div>
            <div className="mt-0.5 text-[22px] font-extrabold text-[#0F172A] tabular-nums">
              {monthsNeeded === null ? '-' : monthsNeeded === 0 ? 'Siap!' : `${monthsNeeded} bulan`}
            </div>
            <div className="text-[13px] font-bold text-[#334155]">{targetDateLabel}</div>
          </div>
          <span className="rounded-lg bg-[#FACC15] px-2.5 py-1 text-[13px] font-extrabold text-[#0F172A] tabular-nums">
            {pct}%
          </span>
        </div>
        <ProgressBar percent={pct} className="mt-3 bg-white" fillClass="bg-[#334155]" />
        <div className="mt-2 flex justify-between text-[12px] font-semibold text-[#475569] tabular-nums">
          <span>Terkumpul: {formatIDR(totalCollected)}</span>
          <span>Sisa: {formatIDR(remaining)}</span>
        </div>
      </div>

      {/* Add Deposit */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const v = Number(depositAmt);
          if (!v || v <= 0) return;
          addSavingEntry(v, depositNote);
          setDepositAmt('');
          setDepositNote('');
        }}
        className="space-y-2 rounded-xl border border-[#E2E8F0] bg-white p-3.5"
      >
        <div className="text-[12.5px] font-bold text-[#0F172A]">Catat Setoran Tabungan</div>
        <input
          type="text"
          value={depositNote}
          onChange={(e) => setDepositNote(e.target.value)}
          placeholder="Keterangan (opsional)"
          className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[13px] outline-none focus:border-[#475569] focus:bg-white"
        />
        <div className="flex gap-2">
          <input
            type="number"
            inputMode="numeric"
            value={depositAmt}
            onChange={(e) => setDepositAmt(e.target.value)}
            placeholder="Nominal setoran (Rp)"
            className="flex-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[13.5px] font-bold tabular-nums outline-none focus:border-[#475569] focus:bg-white"
            required
          />
          <button
            type="submit"
            className="flex items-center justify-center rounded-lg bg-[#FACC15] px-4 text-[#0F172A]"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </form>

      {/* Plan Settings */}
      <div className="space-y-3 rounded-xl border border-[#E2E8F0] bg-white p-3.5">
        <div className="text-[12.5px] font-bold text-[#0F172A]">Simulasi Rencana</div>
        <label className="block">
          <span className="mb-1 block text-[11.5px] font-semibold text-[#475569]">Target Biaya (Rp)</span>
          <input
            type="number"
            inputMode="numeric"
            value={s.targetAmount}
            onChange={(e) => updateSavingsPlan({ targetAmount: Math.max(0, Number(e.target.value) || 0) })}
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[13.5px] font-bold tabular-nums outline-none focus:border-[#475569] focus:bg-white"
          />
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="block">
            <span className="mb-1 block text-[11.5px] font-semibold text-[#475569]">Saldo Awal</span>
            <input
              type="number"
              inputMode="numeric"
              value={s.initialCollected}
              onChange={(e) => updateSavingsPlan({ initialCollected: Math.max(0, Number(e.target.value) || 0) })}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[13.5px] font-bold tabular-nums outline-none focus:border-[#475569] focus:bg-white"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-[11.5px] font-semibold text-[#475569]">Nabung / Bulan</span>
            <input
              type="number"
              inputMode="numeric"
              value={s.monthlyPlan}
              onChange={(e) => updateSavingsPlan({ monthlyPlan: Math.max(0, Number(e.target.value) || 0) })}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[13.5px] font-bold tabular-nums outline-none focus:border-[#475569] focus:bg-white"
            />
          </label>
        </div>
      </div>

      {s.entries.length > 0 && (
        <section>
          <SectionLabel>Riwayat Setoran</SectionLabel>
          <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
            {s.entries.map((entry) => (
              <div key={entry.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-bold text-[#0F172A]">
                    {entry.note || 'Setoran Tabungan'}
                  </div>
                  <div className="text-[11px] text-[#64748B]">
                    {new Date(entry.createdAt).toLocaleDateString('id-ID')}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-extrabold text-[#334155] tabular-nums">
                    +{formatIDR(entry.amount)}
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteSavingEntry(entry.id)}
                    aria-label="Hapus"
                    className="p-1 text-[#94A3B8] hover:text-[#334155]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

/* ---------- Inline Currency Panel ---------- */
const CurrencyPanel: React.FC = () => {
  const { state, setSarRate } = useAppStore();
  const [sarVal, setSarVal] = useState('100');
  const [idrVal, setIdrVal] = useState(String(100 * state.sarRate));
  const presets = [10, 50, 100, 500, 1000];

  const handleSar = (val: string) => {
    setSarVal(val);
    const n = Number(val);
    setIdrVal(Number.isFinite(n) && val !== '' ? String(Math.round(n * state.sarRate)) : '');
  };
  const handleIdr = (val: string) => {
    setIdrVal(val);
    const n = Number(val);
    setSarVal(Number.isFinite(n) && val !== '' ? (n / state.sarRate).toFixed(2).replace(/\.00$/, '') : '');
  };
  const handleRate = (val: string) => {
    const r = Math.max(1, Number(val) || 1);
    setSarRate(r);
    const s = Number(sarVal);
    if (Number.isFinite(s) && sarVal !== '') setIdrVal(String(Math.round(s * r)));
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3 rounded-xl border border-[#E2E8F0] bg-white p-4">
        <label className="block">
          <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
            Kurs 1 SAR (Rp)
          </span>
          <input
            type="number"
            inputMode="numeric"
            value={state.sarRate}
            onChange={(e) => handleRate(e.target.value)}
            className="w-full rounded-lg border border-[#FDE047] bg-[#FEFCE8] px-3 py-2 text-[14px] font-extrabold text-[#0F172A] tabular-nums outline-none"
          />
        </label>
        <div className="grid grid-cols-2 gap-2.5">
          <label className="block">
            <span className="mb-1 block text-[12px] font-semibold text-[#475569]">SAR</span>
            <input
              type="number"
              inputMode="decimal"
              value={sarVal}
              onChange={(e) => handleSar(e.target.value)}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-[15px] font-extrabold tabular-nums outline-none focus:border-[#334155] focus:bg-white"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-[12px] font-semibold text-[#475569]">IDR</span>
            <input
              type="number"
              inputMode="numeric"
              value={idrVal}
              onChange={(e) => handleIdr(e.target.value)}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-[15px] font-extrabold tabular-nums outline-none focus:border-[#334155] focus:bg-white"
            />
          </label>
        </div>
      </div>

      <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white tabular-nums">
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => handleSar(String(p))}
            className="flex w-full items-center justify-between px-4 py-3 text-[13.5px] active:bg-[#F8FAFC]"
          >
            <span className="font-bold text-[#334155]">{p.toLocaleString('id-ID')} SAR</span>
            <span className="font-extrabold text-[#0F172A]">{formatIDR(p * state.sarRate)}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

/* ---------- Inline Itinerary Panel ---------- */
const ItineraryPanel: React.FC = () => {
  const { state, addItinerary, toggleItinerary, deleteItinerary } = useAppStore();
  const [name, setName] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState('08:00');

  const grouped = useMemo(() => {
    const map = new Map<string, typeof state.itinerary>();
    state.itinerary.forEach((it) => {
      const key = it.date || 'Tanpa Tanggal';
      map.set(key, [...(map.get(key) ?? []), it]);
    });
    return Array.from(map.entries());
  }, [state.itinerary]);

  return (
    <div className="space-y-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          addItinerary({ title: name.trim(), date, time });
          setName('');
        }}
        className="space-y-2 rounded-xl border border-[#E2E8F0] bg-white p-3.5"
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama kegiatan"
          className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[13.5px] outline-none focus:border-[#475569] focus:bg-white"
          required
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[13px] outline-none"
          />
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[13px] outline-none"
          />
        </div>
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-1 rounded-lg bg-[#FACC15] py-2.5 text-[13px] font-extrabold text-[#0F172A]"
        >
          <Plus className="h-4 w-4" />
          Tambah Jadwal
        </button>
      </form>

      {grouped.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-white p-6 text-center text-[13px] text-[#64748B]">
          Belum ada jadwal perjalanan.
        </div>
      ) : (
        grouped.map(([day, items]) => (
          <section key={day}>
            <SectionLabel>{day}</SectionLabel>
            <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
              {items.map((it) => (
                <div key={it.id} className="flex items-center gap-3 px-3.5 py-2.5">
                  <button
                    type="button"
                    onClick={() => toggleItinerary(it.id)}
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      it.done
                        ? 'border-[#FACC15] bg-[#FACC15] text-[#0F172A]'
                        : 'border-[#CBD5E1] bg-white'
                    }`}
                  >
                    {it.done && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </button>
                  <span className="shrink-0 rounded bg-[#F1F5F9] px-2 py-0.5 text-[11.5px] font-bold text-[#334155] tabular-nums">
                    {it.time}
                  </span>
                  <span
                    className={`min-w-0 flex-1 text-[13.5px] ${
                      it.done ? 'text-[#94A3B8] line-through' : 'font-semibold text-[#0F172A]'
                    }`}
                  >
                    {it.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteItinerary(it.id)}
                    aria-label="Hapus"
                    className="p-1 text-[#94A3B8] hover:text-[#334155]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
};

/* ---------- Inline Souvenirs Panel ---------- */
const SouvenirsPanel: React.FC = () => {
  const { state, addSouvenir, toggleSouvenir, deleteSouvenir } = useAppStore();
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [note, setNote] = useState('');

  return (
    <div className="space-y-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          addSouvenir({ name: name.trim(), quantity: quantity.trim() || '1', note: note.trim() });
          setName('');
          setQuantity('1');
          setNote('');
        }}
        className="space-y-2 rounded-xl border border-[#E2E8F0] bg-white p-3.5"
      >
        <div className="grid grid-cols-3 gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama oleh-oleh"
            className="col-span-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[13.5px] outline-none focus:border-[#475569] focus:bg-white"
            required
          />
          <input
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Qty"
            className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[13.5px] outline-none"
          />
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Penerima / catatan"
            className="min-w-0 flex-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[13px] outline-none focus:border-[#475569] focus:bg-white"
          />
          <button
            type="submit"
            className="flex shrink-0 items-center gap-1 rounded-lg bg-[#FACC15] px-4 py-2 text-[13px] font-extrabold text-[#0F172A]"
          >
            <Plus className="h-4 w-4" />
            Tambah
          </button>
        </div>
      </form>

      {state.souvenirs.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-white p-6 text-center text-[13px] text-[#64748B]">
          Belum ada daftar oleh-oleh.
        </div>
      ) : (
        <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
          {state.souvenirs.map((sv) => (
            <div key={sv.id} className="flex items-center gap-3 px-3.5 py-2.5">
              <button
                type="button"
                onClick={() => toggleSouvenir(sv.id)}
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                  sv.bought
                    ? 'border-[#FACC15] bg-[#FACC15] text-[#0F172A]'
                    : 'border-[#CBD5E1] bg-white'
                }`}
              >
                {sv.bought && <Check className="h-3.5 w-3.5 stroke-[3]" />}
              </button>
              <div className="min-w-0 flex-1">
                <div
                  className={`text-[13.5px] font-bold ${
                    sv.bought ? 'text-[#94A3B8] line-through' : 'text-[#0F172A]'
                  }`}
                >
                  {sv.name} <span className="font-semibold text-[#64748B]">× {sv.quantity}</span>
                </div>
                {sv.note && <div className="text-[11.5px] text-[#64748B]">{sv.note}</div>}
              </div>
              <button
                type="button"
                onClick={() => deleteSouvenir(sv.id)}
                aria-label="Hapus"
                className="p-1 text-[#94A3B8] hover:text-[#334155]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------- Inline Qibla Panel ---------- */
const QiblaPanel: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [qiblaBearing, setQiblaBearing] = useState<number>(295);
  const [heading, setHeading] = useState<number>(0);
  const [status, setStatus] = useState<string>('Kompas mati · Default 295° (Jakarta)');
  const activeRef = useRef(false);

  const calcQibla = (lat: number, lon: number) => {
    const kaabaLat = (21.4225 * Math.PI) / 180;
    const kaabaLon = (39.8262 * Math.PI) / 180;
    const userLat = (lat * Math.PI) / 180;
    const dLon = kaabaLon - (lon * Math.PI) / 180;
    const y = Math.sin(dLon);
    const x = Math.cos(userLat) * Math.tan(kaabaLat) - Math.sin(userLat) * Math.cos(dLon);
    return (Math.atan2(y, x) * (180 / Math.PI) + 360) % 360;
  };

  useEffect(() => {
    activeRef.current = isActive;
    if (!isActive) return;

    const onOrientation = (ev: DeviceOrientationEvent) => {
      const webkitHeading = (ev as DeviceOrientationEvent & { webkitCompassHeading?: number })
        .webkitCompassHeading;
      if (typeof webkitHeading === 'number') setHeading(webkitHeading);
      else if (typeof ev.alpha === 'number') setHeading((360 - ev.alpha) % 360);
    };
    window.addEventListener('deviceorientation', onOrientation, true);
    return () => window.removeEventListener('deviceorientation', onOrientation, true);
  }, [isActive]);

  const activateSensors = async () => {
    setIsActive(true);
    activeRef.current = true;
    setStatus('Mengaktifkan GPS & sensor kompas...');

    const devOri = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    if (typeof devOri?.requestPermission === 'function') {
      try {
        await devOri.requestPermission();
      } catch {
        // ignore permission error on unsupported browsers
      }
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (!activeRef.current) return;
          const deg = Math.round(calcQibla(pos.coords.latitude, pos.coords.longitude));
          setQiblaBearing(deg);
          setStatus(`Kompas aktif · Lokasi ${deg}°`);
        },
        () => {
          if (!activeRef.current) return;
          setStatus(`Kompas aktif · Izin lokasi ditolak (${qiblaBearing}°)`);
        }
      );
    } else {
      setStatus(`Kompas aktif · Default ${qiblaBearing}°`);
    }
  };

  const deactivateSensors = () => {
    setIsActive(false);
    activeRef.current = false;
    setHeading(0);
    setStatus(`Kompas dimatikan · ${qiblaBearing}°`);
  };

  const arrowDeg = isActive ? (qiblaBearing - heading + 360) % 360 : qiblaBearing;
  const aligned = isActive && (arrowDeg < 8 || arrowDeg > 352);

  return (
    <div className="flex flex-col items-center space-y-5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-7">
      <div className="flex items-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
            isActive
              ? 'border-[#99F6E4] bg-[#F0FDF9] text-[#0F766E]'
              : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${isActive ? 'bg-[#0D9488]' : 'bg-[#94A3B8]'}`}
          />
          {isActive ? 'Sensor Aktif' : 'Sensor Mati'}
        </span>
      </div>

      <div
        className={`relative flex h-56 w-56 items-center justify-center rounded-full border-2 transition-colors ${
          aligned
            ? 'border-[#FACC15] bg-[#FEFCE8]'
            : isActive
            ? 'border-[#334155] bg-[#F8FAFC]'
            : 'border-[#CBD5E1] bg-[#F8FAFC] opacity-75'
        }`}
      >
        <span className="absolute top-3 text-[12px] font-extrabold text-[#334155]">U</span>
        <span className="absolute bottom-3 text-[12px] font-bold text-[#64748B]">S</span>
        <span className="absolute right-3 text-[12px] font-bold text-[#64748B]">T</span>
        <span className="absolute left-3 text-[12px] font-bold text-[#64748B]">B</span>

        <div
          className="flex h-40 w-40 flex-col items-center transition-transform duration-150"
          style={{ transform: `rotate(${arrowDeg}deg)` }}
        >
          <div className="h-5 w-5 rounded border-2 border-[#FACC15] bg-[#0F172A]" />
          <div className="h-14 w-1 bg-[#334155]" />
        </div>
        <div className="absolute h-3 w-3 rounded-full border-2 border-[#0F172A] bg-[#FACC15]" />
      </div>

      <div className="text-center">
        <div className="t-display tabular-nums">{qiblaBearing}°</div>
        <div className="t-meta mt-1 font-semibold">{status}</div>
      </div>

      {isActive ? (
        <button
          type="button"
          onClick={deactivateSensors}
          className="flex items-center gap-2 rounded-xl border border-[#0F172A] bg-[#0F172A] px-5 py-2.5 text-[13.5px] font-extrabold text-white active:bg-[#1E293B]"
        >
          <PowerOff className="h-4 w-4" />
          Matikan GPS &amp; Kompas
        </button>
      ) : (
        <button
          type="button"
          onClick={activateSensors}
          className="flex items-center gap-2 rounded-xl border border-[#0F172A] bg-[#FACC15] px-5 py-2.5 text-[13.5px] font-extrabold text-[#0F172A] active:bg-[#EAB308]"
        >
          <Power className="h-4 w-4" />
          Aktifkan GPS &amp; Kompas
        </button>
      )}
    </div>
  );
};

/* ---------- Inline Products Panel ---------- */
const ProductsPanel: React.FC = () => {
  const [cat, setCat] = useState(PRODUCT_CATEGORIES[0]);
  const list = RECOMMENDED_PRODUCTS.filter((p) => p.category === cat);

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-[#FDE047] bg-[#FEFCE8] px-4 py-3">
        <div className="t-label text-[#854D0E]">Perlengkapan Pilihan · {RECOMMENDED_PRODUCTS.length} Item</div>
        <h2 className="t-h2 mt-0.5">Rekomendasi Produk Umroh</h2>
        <p className="t-meta mt-0.5 text-[#1E293B]">
          Daftar perlengkapan praktis dalam 4 kategori. Ketuk tombol <strong>Cari</strong> untuk membuka pencarian di Shopee.
        </p>
      </div>

      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
        {PRODUCT_CATEGORIES.map((c) => {
          const count = RECOMMENDED_PRODUCTS.filter((p) => p.category === c).length;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12px] font-bold ${
                cat === c
                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                  : 'border-[#E2E8F0] bg-white text-[#334155]'
              }`}
            >
              <span>{c}</span>
              <span
                className={`rounded px-1.5 py-0.2 text-[11px] tabular-nums ${
                  cat === c ? 'bg-white/20 text-[#FACC15]' : 'bg-[#F1F5F9] text-[#475569]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
        {list.map((p, idx) => (
          <a
            key={p.id}
            href={`https://shopee.co.id/search?keyword=${encodeURIComponent(p.searchQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 px-4 py-3.5 active:bg-[#F8FAFC]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F9] text-[12px] font-extrabold text-[#334155] tabular-nums">
              {idx + 1}
            </span>
            <div className="min-w-0 flex-1">
              <div className="t-h3">{p.name}</div>
              <div className="t-meta mt-0.5">{p.note}</div>
            </div>
            <span className="flex shrink-0 items-center gap-1 rounded-lg border border-[#FDE047] bg-[#FEFCE8] px-2.5 py-1.5 text-[12px] font-bold text-[#0F172A]">
              Cari
              <ExternalLink className="h-3.5 w-3.5" />
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};

/* ---------- Main Segmented Rencana Tab ---------- */
export const PrepareTab: React.FC<PrepareTabProps> = ({
  section,
  checklistSub,
  financeSub,
  scheduleSub,
  toolsSub,
  onChangeSection,
  onChangeChecklistSub,
  onChangeFinanceSub,
  onChangeScheduleSub,
  onChangeToolsSub,
  onOpenProfile,
}) => {
  const {
    state,
    toggleDocument,
    addDocument,
    deleteDocument,
    resetDocuments,
    togglePacking,
    addPacking,
    deletePacking,
    resetPacking,
  } = useAppStore();
  const t = UI_TEXT[state.lang].plan;

  const docsDone = state.documents.filter((d) => d.checked).length;
  const packDone = state.packing.filter((p) => p.checked).length;
  const tlDone = state.timeline.filter((tl) => tl.checked).length;

  return (
    <div>
      <TopBar title={t.title} onOpenProfile={onOpenProfile} />

      <div className="space-y-3.5 px-4 pb-6 pt-3.5">
        {/* Primary 4-Segment Bar */}
        <SegmentedControl
          value={section}
          onChange={onChangeSection}
          options={[
            { id: 'checklist', label: t.sections.checklist },
            { id: 'finance', label: t.sections.finance },
            { id: 'schedule', label: t.sections.schedule },
            { id: 'tools', label: t.sections.tools },
          ]}
        />

        {/* Contextual Sub-Pills + Immediate Interactive Content */}
        {section === 'checklist' && (
          <>
            <SegmentedControl
              variant="sub"
              value={checklistSub}
              onChange={onChangeChecklistSub}
              options={[
                { id: 'documents', label: t.docs, badge: `${docsDone}/${state.documents.length}` },
                { id: 'packing', label: t.packing, badge: `${packDone}/${state.packing.length}` },
                { id: 'timeline', label: t.timeline, badge: `${tlDone}/${state.timeline.length}` },
              ]}
            />
            {checklistSub === 'documents' && (
              <ChecklistPanel
                items={state.documents}
                onToggle={toggleDocument}
                onAdd={addDocument}
                onDelete={deleteDocument}
                onReset={resetDocuments}
              />
            )}
            {checklistSub === 'packing' && (
              <ChecklistPanel
                items={state.packing}
                onToggle={togglePacking}
                onAdd={addPacking}
                onDelete={deletePacking}
                onReset={resetPacking}
              />
            )}
            {checklistSub === 'timeline' && <TimelinePanel />}
          </>
        )}

        {section === 'finance' && (
          <>
            <SegmentedControl
              variant="sub"
              value={financeSub}
              onChange={onChangeFinanceSub}
              options={[
                { id: 'cost', label: t.cost },
                { id: 'savings', label: t.savings },
                { id: 'expenses', label: t.expenses },
                { id: 'currency', label: t.currency },
              ]}
            />
            {financeSub === 'cost' && <CostPanel onGoSavings={() => onChangeFinanceSub('savings')} />}
            {financeSub === 'savings' && <SavingsPanel />}
            {financeSub === 'expenses' && <ExpensesPanel />}
            {financeSub === 'currency' && <CurrencyPanel />}
          </>
        )}

        {section === 'schedule' && (
          <>
            <SegmentedControl
              variant="sub"
              value={scheduleSub}
              onChange={onChangeScheduleSub}
              options={[
                { id: 'itinerary', label: t.itinerary, badge: state.itinerary.length ? `${state.itinerary.length}` : undefined },
                { id: 'souvenirs', label: t.souvenirs, badge: state.souvenirs.length ? `${state.souvenirs.length}` : undefined },
              ]}
            />
            {scheduleSub === 'itinerary' && <ItineraryPanel />}
            {scheduleSub === 'souvenirs' && <SouvenirsPanel />}
          </>
        )}

        {section === 'tools' && (
          <>
            <SegmentedControl
              variant="sub"
              value={toolsSub}
              onChange={onChangeToolsSub}
              options={[
                { id: 'qibla', label: t.qibla },
                { id: 'products', label: t.products, badge: `${RECOMMENDED_PRODUCTS.length}` },
              ]}
            />
            {toolsSub === 'qibla' && <QiblaPanel />}
            {toolsSub === 'products' && <ProductsPanel />}
          </>
        )}
      </div>
    </div>
  );
};
