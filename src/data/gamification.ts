export interface LevelDef {
  level: number;
  title: string;
  minXp: number;
  color: string;
}

// Level titles themed after the book's own concepts/chapters.
export const LEVELS: LevelDef[] = [
  { level: 1, title: 'Calorie Believer', minXp: 0, color: '#8892a6' },
  { level: 2, title: 'Set-Point Skeptic', minXp: 150, color: '#7bb0ff' },
  { level: 3, title: 'Insulin Aware', minXp: 400, color: '#5cc8ff' },
  { level: 4, title: 'Fasting Novice', minXp: 800, color: '#7bffb0' },
  { level: 5, title: 'Resistance Breaker', minXp: 1400, color: '#38d9a9' },
  { level: 6, title: 'Hormone Whisperer', minXp: 2200, color: '#f5c542' },
  { level: 7, title: 'Set-Point Bender', minXp: 3200, color: '#ffa94d' },
  { level: 8, title: 'Metabolic Master', minXp: 4500, color: '#ff7b7b' },
  { level: 9, title: 'Obesity Code Cracked', minXp: 6200, color: '#c084fc' },
  { level: 10, title: 'The New Hope', minXp: 8500, color: '#f472b6' },
];

export const XP = {
  MEAL_LOGGED: 10,
  SUPPLEMENT_LOGGED: 5,
  WORKOUT_LOGGED: 25,
  DAILY_FAST_COMPLETE: 20,
  EXTENDED_FAST_COMPLETE: 80,
  MEASUREMENT_LOGGED: 15,
  FULL_DAY_PERFECT: 40, // bonus for hitting everything in a day
};

export const getLevelForXp = (xp: number): LevelDef => {
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (xp >= lvl.minXp) current = lvl;
  }
  return current;
};

export const getNextLevel = (xp: number): LevelDef | null => {
  const current = getLevelForXp(xp);
  const idx = LEVELS.findIndex((l) => l.level === current.level);
  return LEVELS[idx + 1] ?? null;
};

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  check: (ctx: AchievementContext) => boolean;
}

export interface AchievementContext {
  totalMealsLogged: number;
  totalWorkoutsLogged: number;
  totalDailyFastsCompleted: number;
  totalExtendedFastsCompleted: number;
  currentStreak: number;
  longestStreak: number;
  weightLostKg: number;
  measurementCount: number;
  perfectDays: number;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_log',
    title: 'Day One',
    description: 'Log your very first meal.',
    icon: '🌱',
    check: (c) => c.totalMealsLogged >= 1,
  },
  {
    id: 'first_fast',
    title: 'Break the Cycle',
    description: 'Complete your first full 24hr fast.',
    icon: '⏳',
    check: (c) => c.totalExtendedFastsCompleted >= 1,
  },
  {
    id: 'streak_3',
    title: 'Momentum',
    description: '3-day streak of full plan adherence.',
    icon: '🔥',
    check: (c) => c.currentStreak >= 3 || c.longestStreak >= 3,
  },
  {
    id: 'streak_7',
    title: 'One Week Strong',
    description: '7-day streak of full plan adherence.',
    icon: '🔥',
    check: (c) => c.longestStreak >= 7,
  },
  {
    id: 'streak_30',
    title: 'Set-Point Shifter',
    description: '30-day streak — your body set weight is listening.',
    icon: '🏆',
    check: (c) => c.longestStreak >= 30,
  },
  {
    id: 'fasts_10',
    title: 'Insulin Detox',
    description: 'Complete 10 full 24hr fasts.',
    icon: '💧',
    check: (c) => c.totalExtendedFastsCompleted >= 10,
  },
  {
    id: 'workouts_20',
    title: 'Fasted & Fierce',
    description: 'Log 20 fasted workouts (gym + badminton).',
    icon: '🏸',
    check: (c) => c.totalWorkoutsLogged >= 20,
  },
  {
    id: 'weight_5',
    title: '5kg Down',
    description: 'Lose your first 5kg from your starting weight.',
    icon: '⚖️',
    check: (c) => c.weightLostKg >= 5,
  },
  {
    id: 'weight_10',
    title: 'Double Digits',
    description: 'Lose 10kg from your starting weight.',
    icon: '⚖️',
    check: (c) => c.weightLostKg >= 10,
  },
  {
    id: 'weight_15',
    title: 'Halfway Hero',
    description: 'Lose 15kg — you are over halfway to goal.',
    icon: '🎯',
    check: (c) => c.weightLostKg >= 15,
  },
  {
    id: 'weight_20',
    title: 'Metabolic Rewrite',
    description: 'Lose 20kg from your starting weight.',
    icon: '🚀',
    check: (c) => c.weightLostKg >= 20,
  },
  {
    id: 'weight_30',
    title: 'Goal Crusher',
    description: 'Lose 30kg — you are at or near your goal weight.',
    icon: '👑',
    check: (c) => c.weightLostKg >= 30,
  },
  {
    id: 'tracker_10',
    title: 'Data Driven',
    description: 'Log 10 weight/measurement check-ins.',
    icon: '📊',
    check: (c) => c.measurementCount >= 10,
  },
  {
    id: 'perfect_10',
    title: 'Textbook Week',
    description: 'Complete 10 perfect days (everything checked off).',
    icon: '📖',
    check: (c) => c.perfectDays >= 10,
  },
];
