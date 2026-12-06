import React, { useState } from 'react';
import { Plus, Settings2, Trash2 } from 'lucide-react';
import { EXPENSE_CATEGORIES } from '../data/checklists';
import { formatIDR, formatSAR, useAppStore } from '../store/useAppStore';

export const ExpensesPanel: React.FC = () => {
  const { state, addExpense, deleteExpense, setSarRate } = useAppStore();
  const [currency, setCurrency] = useState<'SAR' | 'IDR'>('SAR');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[4]);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [filterCat, setFilterCat] = useState<string>('ALL');
  const [editingRate, setEditingRate] = useState(false);
  const [rateInput, setRateInput] = useState(String(state.sarRate));

  const totalIdr = state.expenses.reduce(
    (sum, item) => sum + (item.currency === 'SAR' ? item.amount * state.sarRate : item.amount),
    0
  );
  const totalSar = totalIdr / state.sarRate;

  const filtered =
    filterCat === 'ALL' ? state.expenses : state.expenses.filter((e) => e.category === filterCat);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(amount);
    if (!description.trim() || !num || num <= 0) return;
    addExpense({ description: description.trim(), amount: num, currency, category, date });
    setDescription('');
    setAmount('');
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#FDE047] bg-[#FEFCE8] p-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
            Total ({state.expenses.length})
          </span>
          <button
            type="button"
            onClick={() => {
              setRateInput(String(state.sarRate));
              setEditingRate((v) => !v);
            }}
            className="flex items-center gap-1 rounded-md border border-[#FDE047] bg-white px-2 py-0.5 text-[11px] font-bold text-[#334155] tabular-nums"
          >
            <Settings2 className="h-3 w-3" />1 SAR = {formatIDR(state.sarRate)}
          </button>
        </div>
        <div className="mt-1 text-[22px] font-extrabold text-[#0F172A] tabular-nums">
          {formatIDR(totalIdr)}
        </div>
        <div className="text-[13px] font-bold text-[#475569] tabular-nums">≈ {formatSAR(totalSar)}</div>

        {editingRate && (
          <div className="mt-3 flex gap-2 border-t border-[#FDE047] pt-3">
            <input
              type="number"
              value={rateInput}
              onChange={(e) => setRateInput(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-[13px] font-semibold tabular-nums"
            />
            <button
              type="button"
              onClick={() => {
                const v = Number(rateInput);
                if (v > 0) setSarRate(v);
                setEditingRate(false);
              }}
              className="shrink-0 rounded-lg bg-[#334155] px-3.5 py-2 text-[12px] font-bold text-white"
            >
              Simpan
            </button>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-2.5 rounded-xl border border-[#E2E8F0] bg-white p-3.5">
        <div className="grid grid-cols-2 gap-2">
          {(['SAR', 'IDR'] as const).map((cur) => (
            <button
              key={cur}
              type="button"
              onClick={() => setCurrency(cur)}
              className={`rounded-lg border py-2 text-[12.5px] font-bold ${
                currency === cur
                  ? 'border-[#FDE047] bg-[#FACC15] text-[#0F172A]'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]'
              }`}
            >
              {cur}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Keterangan"
          className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-[13.5px] outline-none focus:border-[#475569] focus:bg-white"
          required
        />

        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder={`Nominal (${currency})`}
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-[13.5px] font-semibold tabular-nums outline-none focus:border-[#475569] focus:bg-white"
            required
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-[13px] outline-none focus:border-[#475569] focus:bg-white"
          />
        </div>

        <div className="flex gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="min-w-0 flex-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-[13px] outline-none focus:border-[#475569] focus:bg-white"
          >
            {EXPENSE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="flex shrink-0 items-center gap-1 rounded-lg bg-[#334155] px-4 py-2.5 text-[13px] font-bold text-white"
          >
            <Plus className="h-4 w-4" />
            Tambah
          </button>
        </div>
      </form>

      {state.expenses.length > 0 && (
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
          {['ALL', ...EXPENSE_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`shrink-0 rounded-lg border px-2.5 py-1 text-[11.5px] font-bold ${
                filterCat === cat
                  ? 'border-[#334155] bg-[#334155] text-white'
                  : 'border-[#E2E8F0] bg-white text-[#64748B]'
              }`}
            >
              {cat === 'ALL' ? 'Semua' : cat}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-white p-6 text-center text-[13px] text-[#64748B]">
          Belum ada catatan pengeluaran.
        </div>
      ) : (
        <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
          {filtered.map((item) => {
            const idrVal = item.currency === 'SAR' ? item.amount * state.sarRate : item.amount;
            return (
              <div key={item.id} className="flex items-center justify-between gap-3 px-3.5 py-3">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13.5px] font-bold text-[#0F172A]">{item.description}</div>
                  <div className="mt-0.5 text-[11.5px] text-[#64748B]">
                    {item.category} · {item.date}
                  </div>
                </div>
                <div className="text-right tabular-nums">
                  <div className="text-[13.5px] font-extrabold text-[#0F172A]">
                    {item.currency === 'SAR' ? formatSAR(item.amount) : formatIDR(item.amount)}
                  </div>
                  {item.currency === 'SAR' && (
                    <div className="text-[11px] text-[#64748B]">{formatIDR(idrVal)}</div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => deleteExpense(item.id)}
                  aria-label="Hapus"
                  className="p-1 text-[#94A3B8] hover:text-[#334155]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
