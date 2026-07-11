export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export const DAY_KEYS: DayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

export const DAY_LABELS: Record<DayKey, string> = {
  mon: 'Monday',
  tue: 'Tuesday',
  wed: 'Wednesday',
  thu: 'Thursday',
  fri: 'Friday',
  sat: 'Saturday',
  sun: 'Sunday',
};

export interface FoodItem {
  name: string;
  detail?: string;
}

export interface MealBlock {
  title: string;
  time: string; // "12:00 PM"
  kcal: number;
  items: FoodItem[];
  note?: string;
}

export interface DayPlan {
  day: DayKey;
  focus: string; // e.g. "High fibre day | Vitamin C, Iron"
  isCheatDay?: boolean;
  meal1?: MealBlock; // lunch (noon)
  meal2?: MealBlock; // dinner (10pm) - includes old-breakfast items
  cheatNote?: string;
}

export type SupplementKey =
  | 'vitD'
  | 'b12'
  | 'omega3'
  | 'magnesium'
  | 'creatine'
  | 'protein';

export interface SupplementDef {
  key: SupplementKey;
  name: string;
  dose: string;
  timing: string;
  frequency: 'daily' | '3-4x/week';
  color: string;
}

export type WorkoutKey = 'gym' | 'badminton';

export interface DayLog {
  meal1: boolean;
  meal2: boolean;
  cheatMeal: boolean;
  supplements: Partial<Record<SupplementKey, boolean>>;
  workouts: Partial<Record<WorkoutKey, boolean>>;
  fastCompleted: boolean;
  extendedFastCompleted: boolean;
  waterGlasses: number;
  notes: string;
}

export interface Measurement {
  id: string;
  date: string; // ISO date
  weightKg: number;
  waistCm?: number;
}

export interface AppSettings {
  startDate: string;
  startWeightKg: number;
  goalWeightKg: number;
  startWaistCm?: number;
  gymDays: DayKey[];
  gymTiming: 'evening' | 'morning';
  wakeTime: string;
  sleepTime: string;
  lastMealTime: string; // dinner target time
  firstMealTime: string; // lunch target time
  notificationsEnabled: boolean;
}

export interface AppState {
  settings: AppSettings;
  logs: Record<string, DayLog>; // keyed by ISO date
  measurements: Measurement[];
}
