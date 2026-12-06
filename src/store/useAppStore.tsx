import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AppState,
  ChecklistItem,
  CostCalculatorState,
  ExpenseItem,
  ItineraryItem,
  Lang,
  PersonalNote,
  SouvenirItem,
} from '../types';
import { DEFAULT_DOCUMENTS, DEFAULT_PACKING, DEFAULT_TIMELINE } from '../data/checklists';

const STORAGE_KEY = 'muda_umrah_state_v1';

const DEFAULT_COST: CostCalculatorState = {
  pilgrims: 2,
  flightPerPerson: 8000000,
  madinahHotelPerNight: 700000,
  madinahNights: 7,
  makkahHotelPerNight: 1200000,
  makkahNights: 5,
  visaPerPerson: 3000000,
  transportTotal: 3500000,
  foodPerDayPerPerson: 150000,
  souvenirTotal: 3000000,
};

const INITIAL_STATE: AppState = {
  lang: 'id',
  readerFontSize: 'md',
  sarRate: 4350,
  completedChapters: [],
  documents: DEFAULT_DOCUMENTS,
  packing: DEFAULT_PACKING,
  timeline: DEFAULT_TIMELINE,
  itinerary: [],
  cost: DEFAULT_COST,
  savings: {
    targetAmount: 25000000,
    initialCollected: 5000000,
    monthlyPlan: 2000000,
    entries: [],
  },
  expenses: [],
  notes: [],
  souvenirs: [],
  tawafRound: 0,
  saiLap: 0,
};

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      cost: { ...DEFAULT_COST, ...(parsed.cost ?? {}) },
      savings: { ...INITIAL_STATE.savings, ...(parsed.savings ?? {}) },
    };
  } catch {
    return INITIAL_STATE;
  }
}

interface AppStoreContextValue {
  state: AppState;
  setLang: (lang: Lang) => void;
  setReaderFontSize: (size: 'sm' | 'md' | 'lg') => void;
  setSarRate: (rate: number) => void;
  toggleChapterDone: (id: string) => void;
  markChapterDone: (id: string) => void;
  toggleDocument: (id: string) => void;
  addDocument: (category: string, label: string) => void;
  deleteDocument: (id: string) => void;
  resetDocuments: () => void;
  togglePacking: (id: string) => void;
  addPacking: (category: string, label: string) => void;
  deletePacking: (id: string) => void;
  resetPacking: () => void;
  toggleTimeline: (id: string) => void;
  resetTimeline: () => void;
  addItinerary: (item: Omit<ItineraryItem, 'id'>) => void;
  toggleItinerary: (id: string) => void;
  deleteItinerary: (id: string) => void;
  updateCost: (patch: Partial<CostCalculatorState>) => void;
  updateSavingsPlan: (patch: Partial<AppState['savings']>) => void;
  addSavingEntry: (amount: number, note: string) => void;
  deleteSavingEntry: (id: string) => void;
  addExpense: (item: Omit<ExpenseItem, 'id'>) => void;
  deleteExpense: (id: string) => void;
  addNote: (content: string) => void;
  deleteNote: (id: string) => void;
  addSouvenir: (item: Omit<SouvenirItem, 'id' | 'bought'>) => void;
  toggleSouvenir: (id: string) => void;
  deleteSouvenir: (id: string) => void;
  setTawafRound: (round: number) => void;
  setSaiLap: (lap: number) => void;
  exportJson: () => string;
  importJson: (raw: string) => boolean;
  resetAllData: () => void;
}

const AppStoreContext = createContext<AppStoreContextValue | null>(null);

export const AppStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

  const value: AppStoreContextValue = {
    state,
    setLang: (lang) => setState((s) => ({ ...s, lang })),
    setReaderFontSize: (readerFontSize) => setState((s) => ({ ...s, readerFontSize })),
    setSarRate: (sarRate) => setState((s) => ({ ...s, sarRate: Math.max(1, sarRate) })),

    toggleChapterDone: (id) =>
      setState((s) => ({
        ...s,
        completedChapters: s.completedChapters.includes(id)
          ? s.completedChapters.filter((c) => c !== id)
          : [...s.completedChapters, id],
      })),
    markChapterDone: (id) =>
      setState((s) => ({
        ...s,
        completedChapters: s.completedChapters.includes(id) ? s.completedChapters : [...s.completedChapters, id],
      })),

    toggleDocument: (id) =>
      setState((s) => ({
        ...s,
        documents: s.documents.map((d) => (d.id === id ? { ...d, checked: !d.checked } : d)),
      })),
    addDocument: (category, label) =>
      setState((s) => ({
        ...s,
        documents: [...s.documents, { id: `doc-${uid()}`, category, label: label.trim(), checked: false, isCustom: true }],
      })),
    deleteDocument: (id) =>
      setState((s) => ({ ...s, documents: s.documents.filter((d) => d.id !== id) })),
    resetDocuments: () =>
      setState((s) => ({
        ...s,
        documents: s.documents.map((d) => ({ ...d, checked: false })),
      })),

    togglePacking: (id) =>
      setState((s) => ({
        ...s,
        packing: s.packing.map((p) => (p.id === id ? { ...p, checked: !p.checked } : p)),
      })),
    addPacking: (category, label) =>
      setState((s) => ({
        ...s,
        packing: [...s.packing, { id: `pack-${uid()}`, category, label: label.trim(), checked: false, isCustom: true }],
      })),
    deletePacking: (id) =>
      setState((s) => ({ ...s, packing: s.packing.filter((p) => p.id !== id) })),
    resetPacking: () =>
      setState((s) => ({
        ...s,
        packing: s.packing.map((p) => ({ ...p, checked: false })),
      })),

    toggleTimeline: (id) =>
      setState((s) => ({
        ...s,
        timeline: s.timeline.map((t) => (t.id === id ? { ...t, checked: !t.checked } : t)),
      })),
    resetTimeline: () =>
      setState((s) => ({
        ...s,
        timeline: s.timeline.map((t) => ({ ...t, checked: false })),
      })),

    addItinerary: (item) =>
      setState((s) => ({
        ...s,
        itinerary: [...s.itinerary, { ...item, id: `it-${uid()}` }].sort((a, b) =>
          `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
        ),
      })),
    toggleItinerary: (id) =>
      setState((s) => ({
        ...s,
        itinerary: s.itinerary.map((i) => (i.id === id ? { ...i, done: !i.done } : i)),
      })),
    deleteItinerary: (id) =>
      setState((s) => ({ ...s, itinerary: s.itinerary.filter((i) => i.id !== id) })),

    updateCost: (patch) => setState((s) => ({ ...s, cost: { ...s.cost, ...patch } })),

    updateSavingsPlan: (patch) =>
      setState((s) => ({ ...s, savings: { ...s.savings, ...patch } })),
    addSavingEntry: (amount, note) =>
      setState((s) => ({
        ...s,
        savings: {
          ...s.savings,
          entries: [
            { id: `sav-${uid()}`, amount, note: note.trim(), createdAt: new Date().toISOString() },
            ...s.savings.entries,
          ],
        },
      })),
    deleteSavingEntry: (id) =>
      setState((s) => ({
        ...s,
        savings: {
          ...s.savings,
          entries: s.savings.entries.filter((e) => e.id !== id),
        },
      })),

    addExpense: (item) =>
      setState((s) => ({
        ...s,
        expenses: [{ ...item, id: `exp-${uid()}` }, ...s.expenses],
      })),
    deleteExpense: (id) =>
      setState((s) => ({ ...s, expenses: s.expenses.filter((e) => e.id !== id) })),

    addNote: (content) =>
      setState((s) => ({
        ...s,
        notes: [
          { id: `note-${uid()}`, content: content.trim(), createdAt: new Date().toISOString() } as PersonalNote,
          ...s.notes,
        ],
      })),
    deleteNote: (id) =>
      setState((s) => ({ ...s, notes: s.notes.filter((n) => n.id !== id) })),

    addSouvenir: (item) =>
      setState((s) => ({
        ...s,
        souvenirs: [
          { ...item, id: `souv-${uid()}`, bought: false },
          ...s.souvenirs,
        ],
      })),
    toggleSouvenir: (id) =>
      setState((s) => ({
        ...s,
        souvenirs: s.souvenirs.map((sv) => (sv.id === id ? { ...sv, bought: !sv.bought } : sv)),
      })),
    deleteSouvenir: (id) =>
      setState((s) => ({ ...s, souvenirs: s.souvenirs.filter((sv) => sv.id !== id) })),

    setTawafRound: (tawafRound) => setState((s) => ({ ...s, tawafRound: Math.max(0, Math.min(7, tawafRound)) })),
    setSaiLap: (saiLap) => setState((s) => ({ ...s, saiLap: Math.max(0, Math.min(7, saiLap)) })),

    exportJson: () => JSON.stringify(state, null, 2),
    importJson: (raw) => {
      try {
        const parsed = JSON.parse(raw) as Partial<AppState>;
        if (!parsed || typeof parsed !== 'object') return false;
        setState({
          ...INITIAL_STATE,
          ...parsed,
          cost: { ...DEFAULT_COST, ...(parsed.cost ?? {}) },
          savings: { ...INITIAL_STATE.savings, ...(parsed.savings ?? {}) },
        });
        return true;
      } catch {
        return false;
      }
    },
    resetAllData: () =>
      setState((s) => ({
        ...INITIAL_STATE,
        lang: s.lang,
        documents: DEFAULT_DOCUMENTS.map((d) => ({ ...d, checked: false })),
        packing: DEFAULT_PACKING.map((p) => ({ ...p, checked: false })),
        timeline: DEFAULT_TIMELINE.map((t) => ({ ...t, checked: false })),
        cost: { ...DEFAULT_COST },
        savings: {
          ...INITIAL_STATE.savings,
          entries: [],
        },
        completedChapters: [],
        itinerary: [],
        expenses: [],
        notes: [],
        souvenirs: [],
      })),
  };

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
};

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error('useAppStore must be used inside AppStoreProvider');
  return ctx;
}

export function formatIDR(n: number): string {
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

export function formatSAR(n: number): string {
  return (
    'SAR ' +
    n.toLocaleString('id-ID', {
      minimumFractionDigits: n % 1 === 0 ? 0 : 1,
      maximumFractionDigits: 1,
    })
  );
}
