export type Lang = 'id' | 'ms' | 'en';

export type MainTab = 'home' | 'plan' | 'worship' | 'guide';

export type PlanSection = 'checklist' | 'finance' | 'schedule' | 'tools';
export type ChecklistSub = 'documents' | 'packing' | 'timeline';
export type FinanceSub = 'cost' | 'savings' | 'expenses' | 'currency';
export type ScheduleSub = 'itinerary' | 'souvenirs';
export type ToolsSub = 'qibla' | 'products';

export type WorshipStep = 'miqat' | 'tawaf' | 'sai' | 'tahallul';

export type GuideSegment = 'chapters' | 'roadmap' | 'appendix';

export type ProfileSubView = 'root' | 'notes';

export interface PlanTarget {
  section: PlanSection;
  checklist?: ChecklistSub;
  finance?: FinanceSub;
  schedule?: ScheduleSub;
  tools?: ToolsSub;
}

export interface ChecklistItem {
  id: string;
  category: string;
  label: string;
  checked: boolean;
  isCustom?: boolean;
}

export interface TimelineItem {
  id: string;
  milestone: string;
  label: string;
  checked: boolean;
}

export interface ItineraryItem {
  id: string;
  title: string;
  date: string;
  time: string;
  done?: boolean;
}

export interface CostCalculatorState {
  pilgrims: number;
  flightPerPerson: number;
  madinahHotelPerNight: number;
  madinahNights: number;
  makkahHotelPerNight: number;
  makkahNights: number;
  visaPerPerson: number;
  transportTotal: number;
  foodPerDayPerPerson: number;
  souvenirTotal: number;
}

export interface SavingEntry {
  id: string;
  note: string;
  amount: number;
  createdAt: string;
}

export interface SavingsState {
  targetAmount: number;
  initialCollected: number;
  monthlyPlan: number;
  entries: SavingEntry[];
}

export interface ExpenseItem {
  id: string;
  description: string;
  amount: number;
  currency: 'SAR' | 'IDR';
  category: string;
  date: string;
}

export interface PersonalNote {
  id: string;
  content: string;
  createdAt: string;
}

export interface SouvenirItem {
  id: string;
  name: string;
  quantity: string;
  note: string;
  bought: boolean;
}

export interface AppState {
  lang: Lang;
  readerFontSize: 'sm' | 'md' | 'lg';
  sarRate: number;
  completedChapters: string[];
  documents: ChecklistItem[];
  packing: ChecklistItem[];
  timeline: TimelineItem[];
  itinerary: ItineraryItem[];
  cost: CostCalculatorState;
  savings: SavingsState;
  expenses: ExpenseItem[];
  notes: PersonalNote[];
  souvenirs: SouvenirItem[];
  tawafRound: number;
  saiLap: number;
}
