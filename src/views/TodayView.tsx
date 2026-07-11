import { useMemo } from 'react';
import { useAppStore, todayIso } from '../store/useAppStore';
import { useFastingClock } from '../hooks/useFastingClock';
import { FastingRing } from '../components/FastingRing';
import { XpBar } from '../components/XpBar';
import { StreakBadge } from '../components/StreakBadge';
import { CheckRow } from '../components/CheckRow';
import { getDayKey } from '../utils/dateUtils';
import { getDayPlan } from '../data/mealPlan';
import { SUPPLEMENTS } from '../data/supplements';
import { GYM_DAYS, BADMINTON_DAYS } from '../data/schedule';
import { Droplets, Minus, Plus } from 'lucide-react';

export function TodayView() {
  const today = todayIso();
  const dayKey = getDayKey(new Date());
  const plan = getDayPlan(dayKey);
  const clock = useFastingClock();

  const xp = useAppStore((s) => s.xp);
  const log = useAppStore((s) => s.getLog(today));
  const toggleMeal = useAppStore((s) => s.toggleMeal);
  const toggleSupplement = useAppStore((s) => s.toggleSupplement);
  const toggleWorkout = useAppStore((s) => s.toggleWorkout);
  const toggleFast = useAppStore((s) => s.toggleFast);
  const incrementWater = useAppStore((s) => s.incrementWater);
  const getStreakInfo = useAppStore((s) => s.getStreakInfo);

  const streak = useMemo(() => getStreakInfo(), [getStreakInfo, log]);

  const todaySupplements = SUPPLEMENTS.filter((sup) => {
    if (sup.frequency === 'daily') return true;
    // b12 3-4x/week: mon/wed/fri/sat
    return ['mon', 'wed', 'fri', 'sat'].includes(dayKey);
  });

  const isGymDay = GYM_DAYS.includes(dayKey);
  const isBadmintonDay = BADMINTON_DAYS.includes(dayKey);

  return (
    <div className="max-w-md mx-auto px-4 pt-4 pb-28 space-y-5">
      {/* XP + streak */}
      <div className="grid grid-cols-1 gap-3">
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4">
          <XpBar xp={xp} />
        </div>
        <StreakBadge current={streak.current} longest={streak.longest} />
      </div>

      {/* Fasting ring */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 flex flex-col items-center">
        <div className="text-xs font-semibold text-slate-400 mb-3 uppercase tracking-wide">
          {plan.isCheatDay ? "Sunday · 24hr Fast → Cheat Meal" : `${plan.focus}`}
        </div>
        <FastingRing clock={clock} />
        {clock.isSunday && (
          <button
            onClick={() => toggleFast(today, 'extendedFastCompleted')}
            className={`mt-4 w-full py-2.5 rounded-xl font-semibold text-sm transition-all ${
              log.extendedFastCompleted
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            {log.extendedFastCompleted ? '✓ 24hr Fast Completed' : 'Mark 24hr Fast Complete'}
          </button>
        )}
      </div>

      {/* Meals */}
      {!plan.isCheatDay && plan.meal1 && plan.meal2 && (
        <section>
          <h2 className="text-sm font-bold text-slate-300 mb-2 px-1">Today's Meals</h2>
          <div className="space-y-2">
            <CheckRow
              checked={log.meal1}
              onToggle={() => toggleMeal(today, 'meal1')}
              title={plan.meal1.title}
              subtitle={`${plan.meal1.items.length} items · ~${plan.meal1.kcal} kcal`}
              time={plan.meal1.time}
              icon="🍽️"
            />
            <CheckRow
              checked={log.meal2}
              onToggle={() => toggleMeal(today, 'meal2')}
              title={plan.meal2.title}
              subtitle={`${plan.meal2.items.length} items · ~${plan.meal2.kcal} kcal`}
              time={plan.meal2.time}
              icon="🌙"
            />
          </div>
        </section>
      )}

      {plan.isCheatDay && (
        <section>
          <h2 className="text-sm font-bold text-slate-300 mb-2 px-1">Cheat Meal</h2>
          <CheckRow
            checked={log.cheatMeal}
            onToggle={() => toggleMeal(today, 'cheatMeal')}
            title="Family cheat meal"
            subtitle={plan.cheatNote}
            icon="🎉"
            color="#f472b6"
          />
        </section>
      )}

      {/* Supplements */}
      <section>
        <h2 className="text-sm font-bold text-slate-300 mb-2 px-1">Supplements</h2>
        <div className="space-y-2">
          {todaySupplements.map((sup) => (
            <CheckRow
              key={sup.key}
              checked={!!log.supplements[sup.key]}
              onToggle={() => toggleSupplement(today, sup.key)}
              title={sup.name}
              subtitle={`${sup.dose} · ${sup.timing}`}
              color={sup.color}
            />
          ))}
        </div>
      </section>

      {/* Workouts */}
      <section>
        <h2 className="text-sm font-bold text-slate-300 mb-2 px-1">Training</h2>
        <div className="space-y-2">
          {isGymDay && (
            <CheckRow
              checked={!!log.workouts.gym}
              onToggle={() => toggleWorkout(today, 'gym')}
              title="Full Body Gym (fasted)"
              subtitle="~11:00 AM · before first meal"
              icon="🏋️"
              color="#7bffb0"
            />
          )}
          {isBadmintonDay && (
            <CheckRow
              checked={!!log.workouts.badminton}
              onToggle={() => toggleWorkout(today, 'badminton')}
              title="Badminton"
              subtitle="7:00 – 8:30 PM · fixed, fasted"
              icon="🏸"
              color="#5cc8ff"
            />
          )}
          {!isGymDay && !isBadmintonDay && (
            <div className="text-xs text-slate-500 px-1">Rest / free day — recovery matters too.</div>
          )}
        </div>
      </section>

      {/* Water */}
      <section>
        <h2 className="text-sm font-bold text-slate-300 mb-2 px-1">Hydration</h2>
        <div className="flex items-center justify-between bg-slate-900/60 border border-slate-800 rounded-2xl px-4 py-3">
          <div className="flex items-center gap-2">
            <Droplets size={18} className="text-sky-400" />
            <span className="text-sm font-semibold text-slate-100">
              {log.waterGlasses} glasses
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => incrementWater(today, -1)}
              className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-300"
            >
              <Minus size={14} />
            </button>
            <button
              onClick={() => incrementWater(today, 1)}
              className="w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center text-slate-950"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
