import { useAppStore, todayIso } from '../store/useAppStore';
import { CheckRow } from '../components/CheckRow';
import { getDayKey } from '../utils/dateUtils';
import { DAILY_SCHEDULE, SUNDAY_SCHEDULE, GYM_DAYS, BADMINTON_DAYS } from '../data/schedule';
import { DAY_LABELS, DAY_KEYS } from '../types';
import {
  Sun,
  Coffee,
  UtensilsCrossed,
  Dumbbell,
  Milk,
  Moon,
  Hourglass,
  Droplets,
} from 'lucide-react';

const ICON_MAP: Record<string, typeof Sun> = {
  wake: Sun,
  coffee: Coffee,
  meal: UtensilsCrossed,
  gym: Dumbbell,
  badminton: Dumbbell,
  shake: Milk,
  sleep: Moon,
  fast: Hourglass,
  water: Droplets,
};

export function WorkoutsView() {
  const today = todayIso();
  const dayKey = getDayKey(new Date());
  const isSunday = dayKey === 'sun';
  const schedule = isSunday ? SUNDAY_SCHEDULE : DAILY_SCHEDULE;

  const log = useAppStore((s) => s.getLog(today));
  const toggleWorkout = useAppStore((s) => s.toggleWorkout);

  return (
    <div className="max-w-md mx-auto px-4 pt-4 pb-28">
      <h1 className="text-lg font-bold text-slate-50 mb-1">Daily Rhythm</h1>
      <p className="text-xs text-slate-500 mb-4">
        {isSunday ? "Sunday — fast day schedule" : `Today (${DAY_LABELS[dayKey]}) — training & meal timing`}
      </p>

      {!isSunday && (
        <div className="space-y-2 mb-6">
          {GYM_DAYS.includes(dayKey) && (
            <CheckRow
              checked={!!log.workouts.gym}
              onToggle={() => toggleWorkout(today, 'gym')}
              title="Full Body Gym (fasted)"
              subtitle="~11:00 AM, before Meal 1"
              icon="🏋️"
              color="#7bffb0"
            />
          )}
          {BADMINTON_DAYS.includes(dayKey) && (
            <CheckRow
              checked={!!log.workouts.badminton}
              onToggle={() => toggleWorkout(today, 'badminton')}
              title="Badminton"
              subtitle="7:00 – 8:30 PM, fixed & fasted"
              icon="🏸"
              color="#5cc8ff"
            />
          )}
        </div>
      )}

      <div className="relative pl-6">
        <div className="absolute left-[9px] top-2 bottom-2 w-px bg-slate-800" />
        <div className="space-y-4">
          {schedule.map((event, i) => {
            const Icon = ICON_MAP[event.icon] ?? Sun;
            return (
              <div key={i} className="relative">
                <div
                  className={`absolute -left-6 top-0.5 w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${
                    event.tag === 'fasted'
                      ? 'bg-emerald-500/20 border-emerald-400'
                      : event.tag === 'eating'
                      ? 'bg-amber-500/20 border-amber-400'
                      : 'bg-slate-800 border-slate-600'
                  }`}
                  style={{ width: 18, height: 18 }}
                >
                  <Icon size={9} className="text-slate-200" />
                </div>
                <div className="bg-slate-900/60 border border-slate-800 rounded-xl px-3.5 py-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-100">{event.label}</span>
                    <span className="text-xs font-mono text-slate-500">{event.time}</span>
                  </div>
                  {event.detail && (
                    <div className="text-xs text-slate-500 mt-0.5">{event.detail}</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 bg-slate-900/60 border border-slate-800 rounded-2xl p-4">
        <div className="text-sm font-bold text-slate-200 mb-2">Weekly training split</div>
        <div className="grid grid-cols-7 gap-1.5">
          {DAY_KEYS.map((d) => (
            <div key={d} className="text-center">
              <div className="text-[10px] text-slate-500 mb-1">{DAY_LABELS[d].slice(0, 2)}</div>
              <div className="flex flex-col gap-1 items-center">
                {GYM_DAYS.includes(d) && (
                  <div className="w-2 h-2 rounded-full bg-emerald-400" title="Gym" />
                )}
                {BADMINTON_DAYS.includes(d) && (
                  <div className="w-2 h-2 rounded-full bg-sky-400" title="Badminton" />
                )}
                {d === 'sun' && <div className="w-2 h-2 rounded-full bg-pink-400" title="Fast/Cheat" />}
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-4 mt-3 text-[11px] text-slate-500">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" /> Gym</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sky-400 inline-block" /> Badminton</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-pink-400 inline-block" /> Fast/Cheat</span>
        </div>
      </div>
    </div>
  );
}
