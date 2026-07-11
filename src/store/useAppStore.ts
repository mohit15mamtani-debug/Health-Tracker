import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppSettings, DayLog, Measurement, SupplementKey, WorkoutKey } from '../types';
import { XP, ACHIEVEMENTS, type AchievementContext } from '../data/gamification';

const todayIso = () => new Date().toISOString().slice(0, 10);

const emptyLog = (): DayLog => ({
  meal1: false,
  meal2: false,
  cheatMeal: false,
  supplements: {},
  workouts: {},
  fastCompleted: false,
  extendedFastCompleted: false,
  waterGlasses: 0,
  notes: '',
});

const defaultSettings: AppSettings = {
  startDate: todayIso(),
  startWeightKg: 125,
  goalWeightKg: 95,
  gymDays: ['mon', 'wed', 'fri'],
  gymTiming: 'morning',
  wakeTime: '10:00',
  sleepTime: '02:00',
  firstMealTime: '12:00',
  lastMealTime: '22:00',
  notificationsEnabled: false,
};

interface XpEvent {
  id: string;
  amount: number;
  label: string;
}

interface AppStoreState {
  settings: AppSettings;
  logs: Record<string, DayLog>;
  measurements: Measurement[];
  xp: number;
  unlockedAchievements: string[];
  xpFeed: XpEvent[];
  newlyUnlocked: string[];

  updateSettings: (partial: Partial<AppSettings>) => void;
  getLog: (dateIso: string) => DayLog;
  toggleMeal: (dateIso: string, meal: 'meal1' | 'meal2' | 'cheatMeal') => void;
  toggleSupplement: (dateIso: string, key: SupplementKey) => void;
  toggleWorkout: (dateIso: string, key: WorkoutKey) => void;
  toggleFast: (dateIso: string, kind: 'fastCompleted' | 'extendedFastCompleted') => void;
  incrementWater: (dateIso: string, delta: number) => void;
  setNotes: (dateIso: string, notes: string) => void;
  addMeasurement: (m: Omit<Measurement, 'id'>) => void;
  deleteMeasurement: (id: string) => void;
  clearNewlyUnlocked: () => void;
  dismissXpEvent: (id: string) => void;
  resetAll: () => void;

  getStreakInfo: () => { current: number; longest: number };
  getAchievementContext: () => AchievementContext;
}

let xpEventCounter = 0;

export const useAppStore = create<AppStoreState>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      logs: {},
      measurements: [],
      xp: 0,
      unlockedAchievements: [],
      xpFeed: [],
      newlyUnlocked: [],

      updateSettings: (partial) =>
        set((s) => ({ settings: { ...s.settings, ...partial } })),

      getLog: (dateIso) => get().logs[dateIso] ?? emptyLog(),

      toggleMeal: (dateIso, meal) => {
        set((s) => {
          const log = { ...(s.logs[dateIso] ?? emptyLog()) };
          const wasOn = log[meal];
          log[meal] = !wasOn;
          const logs = { ...s.logs, [dateIso]: log };
          return { logs };
        });
        const nowOn = get().logs[dateIso]?.[meal];
        if (nowOn) {
          addXpAndCheck(set, get, XP.MEAL_LOGGED, meal === 'cheatMeal' ? 'Cheat meal logged' : 'Meal logged');
        }
      },

      toggleSupplement: (dateIso, key) => {
        set((s) => {
          const log = { ...(s.logs[dateIso] ?? emptyLog()) };
          const supplements = { ...log.supplements, [key]: !log.supplements[key] };
          log.supplements = supplements;
          return { logs: { ...s.logs, [dateIso]: log } };
        });
        const nowOn = get().logs[dateIso]?.supplements[key];
        if (nowOn) addXpAndCheck(set, get, XP.SUPPLEMENT_LOGGED, 'Supplement taken');
      },

      toggleWorkout: (dateIso, key) => {
        set((s) => {
          const log = { ...(s.logs[dateIso] ?? emptyLog()) };
          const workouts = { ...log.workouts, [key]: !log.workouts[key] };
          log.workouts = workouts;
          return { logs: { ...s.logs, [dateIso]: log } };
        });
        const nowOn = get().logs[dateIso]?.workouts[key];
        if (nowOn) addXpAndCheck(set, get, XP.WORKOUT_LOGGED, key === 'gym' ? 'Gym session logged' : 'Badminton logged');
      },

      toggleFast: (dateIso, kind) => {
        set((s) => {
          const log = { ...(s.logs[dateIso] ?? emptyLog()) };
          log[kind] = !log[kind];
          return { logs: { ...s.logs, [dateIso]: log } };
        });
        const nowOn = get().logs[dateIso]?.[kind];
        if (nowOn) {
          const isExtended = kind === 'extendedFastCompleted';
          addXpAndCheck(
            set,
            get,
            isExtended ? XP.EXTENDED_FAST_COMPLETE : XP.DAILY_FAST_COMPLETE,
            isExtended ? '24hr fast completed!' : 'Daily fast window completed'
          );
        }
      },

      incrementWater: (dateIso, delta) => {
        set((s) => {
          const log = { ...(s.logs[dateIso] ?? emptyLog()) };
          log.waterGlasses = Math.max(0, log.waterGlasses + delta);
          return { logs: { ...s.logs, [dateIso]: log } };
        });
      },

      setNotes: (dateIso, notes) => {
        set((s) => {
          const log = { ...(s.logs[dateIso] ?? emptyLog()) };
          log.notes = notes;
          return { logs: { ...s.logs, [dateIso]: log } };
        });
      },

      addMeasurement: (m) => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        set((s) => ({
          measurements: [...s.measurements, { ...m, id }].sort((a, b) =>
            a.date.localeCompare(b.date)
          ),
        }));
        addXpAndCheck(set, get, XP.MEASUREMENT_LOGGED, 'Measurement logged');
      },

      deleteMeasurement: (id) => {
        set((s) => ({ measurements: s.measurements.filter((m) => m.id !== id) }));
      },

      clearNewlyUnlocked: () => set({ newlyUnlocked: [] }),
      dismissXpEvent: (id) => set((s) => ({ xpFeed: s.xpFeed.filter((e) => e.id !== id) })),

      resetAll: () =>
        set({
          settings: defaultSettings,
          logs: {},
          measurements: [],
          xp: 0,
          unlockedAchievements: [],
          xpFeed: [],
          newlyUnlocked: [],
        }),

      getStreakInfo: () => computeStreaks(get().logs),

      getAchievementContext: () => {
        const s = get();
        const logsArr = Object.values(s.logs);
        const totalMealsLogged = logsArr.reduce(
          (sum, l) => sum + (l.meal1 ? 1 : 0) + (l.meal2 ? 1 : 0) + (l.cheatMeal ? 1 : 0),
          0
        );
        const totalWorkoutsLogged = logsArr.reduce(
          (sum, l) => sum + Object.values(l.workouts).filter(Boolean).length,
          0
        );
        const totalDailyFastsCompleted = logsArr.filter((l) => l.fastCompleted).length;
        const totalExtendedFastsCompleted = logsArr.filter((l) => l.extendedFastCompleted).length;
        const { current, longest } = computeStreaks(s.logs);
        const sortedMeasurements = [...s.measurements].sort((a, b) => a.date.localeCompare(b.date));
        const latestWeight = sortedMeasurements.at(-1)?.weightKg ?? s.settings.startWeightKg;
        const weightLostKg = Math.max(0, s.settings.startWeightKg - latestWeight);
        const perfectDays = logsArr.filter(
          (l) => l.meal1 && l.meal2 && (l.fastCompleted || l.extendedFastCompleted)
        ).length;
        return {
          totalMealsLogged,
          totalWorkoutsLogged,
          totalDailyFastsCompleted,
          totalExtendedFastsCompleted,
          currentStreak: current,
          longestStreak: longest,
          weightLostKg,
          measurementCount: s.measurements.length,
          perfectDays,
        };
      },
    }),
    { name: 'obesity-code-tracker' }
  )
);

function computeStreaks(logs: Record<string, DayLog>) {
  const dates = Object.keys(logs)
    .filter((d) => {
      const l = logs[d];
      return l.meal1 && l.meal2;
    })
    .sort();
  if (dates.length === 0) return { current: 0, longest: 0 };

  let longest = 1;
  let run = 1;
  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i - 1]);
    const cur = new Date(dates[i]);
    const diffDays = Math.round((cur.getTime() - prev.getTime()) / 86400000);
    if (diffDays === 1) {
      run += 1;
    } else {
      run = 1;
    }
    longest = Math.max(longest, run);
  }

  // current streak: walk back from today
  let current = 0;
  const cursor = new Date();
  for (;;) {
    const iso = cursor.toISOString().slice(0, 10);
    const l = logs[iso];
    if (l && l.meal1 && l.meal2) {
      current += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  return { current, longest };
}

function addXpAndCheck(
  set: (fn: (s: AppStoreState) => Partial<AppStoreState>) => void,
  get: () => AppStoreState,
  amount: number,
  label: string
) {
  const eventId = `xp-${Date.now()}-${xpEventCounter++}`;
  set((s) => ({
    xp: s.xp + amount,
    xpFeed: [...s.xpFeed, { id: eventId, amount, label }],
  }));

  // check achievements
  const ctx = get().getAchievementContext();
  const unlocked = get().unlockedAchievements;
  const newlyUnlocked: string[] = [];
  ACHIEVEMENTS.forEach((a) => {
    if (!unlocked.includes(a.id) && a.check(ctx)) {
      newlyUnlocked.push(a.id);
    }
  });
  if (newlyUnlocked.length > 0) {
    set((s) => ({
      unlockedAchievements: [...s.unlockedAchievements, ...newlyUnlocked],
      newlyUnlocked: [...s.newlyUnlocked, ...newlyUnlocked],
    }));
  }
}

export { todayIso };
