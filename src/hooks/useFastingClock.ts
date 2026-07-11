import { useEffect, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { getDayKey, toIso, addDays } from '../utils/dateUtils';

export interface FastingClockResult {
  isSunday: boolean;
  isFasting: boolean;
  label: string;
  elapsedMs: number;
  targetMs: number; // total target duration for the current fast
  remainingMs: number;
  progressPct: number;
}

/**
 * Computes live fasting state.
 * Mon-Sat: eating window is [firstMealTime, lastMealTime]. Outside that
 * window (i.e. lastMealTime yesterday/today -> firstMealTime today/tomorrow)
 * counts as a fasting period (~14h daily IF window).
 * Sunday: full 24h fast from Saturday's lastMealTime until Sunday evening
 * (we use lastMealTime + 24h as the target, actual break is whenever the
 * user logs the cheat meal).
 */
export function useFastingClock(): FastingClockResult {
  const settings = useAppStore((s) => s.settings);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const dayKey = getDayKey(now);
  const isSunday = dayKey === 'sun';

  const [firstH, firstM] = settings.firstMealTime.split(':').map(Number);
  const [lastH, lastM] = settings.lastMealTime.split(':').map(Number);

  const todayIsoStr = toIso(now);

  const makeDateAt = (dateIso: string, h: number, m: number) => {
    const d = new Date(dateIso + 'T00:00:00');
    d.setHours(h, m, 0, 0);
    return d;
  };

  if (isSunday) {
    // fast started Saturday at lastMealTime
    const satIso = addDays(todayIsoStr, -1);
    const fastStart = makeDateAt(satIso, lastH, lastM);
    const target = 24 * 60 * 60 * 1000;
    const elapsed = now.getTime() - fastStart.getTime();
    const remaining = target - elapsed;
    return {
      isSunday: true,
      isFasting: remaining > 0,
      label: remaining > 0 ? '24-Hour Fast in progress' : 'Fast complete — enjoy your meal!',
      elapsedMs: elapsed,
      targetMs: target,
      remainingMs: remaining,
      progressPct: Math.min(100, Math.max(0, (elapsed / target) * 100)),
    };
  }

  // Mon-Sat daily IF window
  const todayFirstMeal = makeDateAt(todayIsoStr, firstH, firstM);
  const todayLastMeal = makeDateAt(todayIsoStr, lastH, lastM);

  let isFasting: boolean;
  let fastStart: Date;
  let fastEnd: Date;

  if (now < todayFirstMeal) {
    // still fasting from yesterday's last meal until today's first meal
    isFasting = true;
    const yestIso = addDays(todayIsoStr, -1);
    fastStart = makeDateAt(yestIso, lastH, lastM);
    fastEnd = todayFirstMeal;
  } else if (now >= todayFirstMeal && now < todayLastMeal) {
    // eating window
    isFasting = false;
    fastStart = todayFirstMeal;
    fastEnd = todayLastMeal;
  } else {
    // fasting from today's last meal until tomorrow's first meal
    isFasting = true;
    fastStart = todayLastMeal;
    const tomorrowIso = addDays(todayIsoStr, 1);
    fastEnd = makeDateAt(tomorrowIso, firstH, firstM);
  }

  const target = fastEnd.getTime() - fastStart.getTime();
  const elapsed = now.getTime() - fastStart.getTime();
  const remaining = target - elapsed;

  return {
    isSunday: false,
    isFasting,
    label: isFasting ? 'Fasting window' : 'Eating window open',
    elapsedMs: elapsed,
    targetMs: target,
    remainingMs: remaining,
    progressPct: Math.min(100, Math.max(0, (elapsed / target) * 100)),
  };
}
