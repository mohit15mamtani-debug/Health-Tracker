import type { DayKey } from '../types';

export interface ScheduleEvent {
  time: string; // 24h "HH:MM" for sorting
  label: string;
  detail?: string;
  icon: 'wake' | 'coffee' | 'meal' | 'gym' | 'badminton' | 'shake' | 'sleep' | 'fast' | 'water';
  tag?: 'fasted' | 'eating' | 'fixed';
}

// Mon-Sat daily schedule (Sunday is the fast/cheat day, handled separately)
export const DAILY_SCHEDULE: ScheduleEvent[] = [
  { time: '10:00', label: 'Wake up', icon: 'wake' },
  {
    time: '10:15',
    label: 'Black coffee (optional, if drowsy)',
    detail: 'No protein mixed in — keep it black to protect the fast',
    icon: 'coffee',
    tag: 'fasted',
  },
  {
    time: '11:00',
    label: 'Gym (3x/week: Mon / Wed / Fri)',
    detail: 'Full body, fasted state',
    icon: 'gym',
    tag: 'fasted',
  },
  {
    time: '12:00',
    label: 'MEAL 1 — Lunch + Protein Shake',
    detail: 'Salad → curd/chaas → lunch → shake with coffee, one sitting',
    icon: 'meal',
    tag: 'eating',
  },
  {
    time: '18:30',
    label: 'Gym / Wind down',
    detail: 'Free time before badminton',
    icon: 'gym',
  },
  {
    time: '19:00',
    label: 'Badminton',
    detail: 'Fixed 7:00–8:30 PM, fasted',
    icon: 'badminton',
    tag: 'fasted',
  },
  {
    time: '21:00',
    label: 'Creatine',
    detail: 'Post-workout',
    icon: 'shake',
  },
  {
    time: '22:00',
    label: 'MEAL 2 — Dinner + Oats',
    detail: 'Last bite by ~10:30 PM — stay upright 20-30 min after',
    icon: 'meal',
    tag: 'eating',
  },
  { time: '02:00', label: 'Sleep', detail: 'Aim earlier when possible', icon: 'sleep' },
];

export const SUNDAY_SCHEDULE: ScheduleEvent[] = [
  {
    time: '22:00',
    label: '24hr fast begins',
    detail: 'Starts from Saturday dinner (~10 PM)',
    icon: 'fast',
    tag: 'fasted',
  },
  { time: '10:00', label: 'Wake up', icon: 'wake' },
  {
    time: '10:15',
    label: 'Water / black coffee / tea',
    detail: 'Stay hydrated, add a pinch of salt if needed',
    icon: 'water',
    tag: 'fasted',
  },
  {
    time: '19:00',
    label: 'Break fast — Cheat Meal',
    detail: 'Family meal out. Start with lighter items, enjoy fully, no guilt.',
    icon: 'meal',
    tag: 'eating',
  },
];

export const GYM_DAYS: DayKey[] = ['mon', 'wed', 'fri'];
export const BADMINTON_DAYS: DayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
