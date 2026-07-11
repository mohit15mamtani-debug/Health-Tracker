import { useState } from 'react';
import { MEAL_PLAN } from '../data/mealPlan';
import { DAY_LABELS, type DayKey } from '../types';
import { getDayKey } from '../utils/dateUtils';

export function MealsView() {
  const [selected, setSelected] = useState<DayKey>(getDayKey(new Date()));
  const plan = MEAL_PLAN.find((d) => d.day === selected)!;

  return (
    <div className="max-w-md mx-auto px-4 pt-4 pb-28">
      <h1 className="text-lg font-bold text-slate-50 mb-1">Weekly Meal Plan</h1>
      <p className="text-xs text-slate-500 mb-4">
        2 meals/day, Mon–Sat · Sunday = 24hr fast + 1 cheat meal
      </p>

      <div className="flex gap-1.5 overflow-x-auto pb-2 mb-4 -mx-1 px-1">
        {Object.entries(DAY_LABELS).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setSelected(key as DayKey)}
            className={`flex-shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              selected === key
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-slate-900 text-slate-400 border border-slate-800'
            }`}
          >
            {label.slice(0, 3)}
          </button>
        ))}
      </div>

      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 mb-4">
        <div className="text-xs font-bold text-emerald-400 uppercase tracking-wide">
          {DAY_LABELS[selected]}
        </div>
        <div className="text-sm text-slate-400 mt-0.5">{plan.focus}</div>
      </div>

      {plan.isCheatDay ? (
        <div className="bg-pink-500/10 border border-pink-500/30 rounded-2xl p-4">
          <div className="text-sm font-bold text-pink-300 mb-2">🎉 Cheat Day Protocol</div>
          <p className="text-sm text-slate-300 leading-relaxed">{plan.cheatNote}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {[plan.meal1, plan.meal2].map((meal, idx) =>
            meal ? (
              <div key={idx} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-sm font-bold text-slate-100">{meal.title}</div>
                  <div className="text-xs font-mono text-slate-500">{meal.time}</div>
                </div>
                <ul className="space-y-2 mb-3">
                  {meal.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-400 mt-1 text-[10px]">●</span>
                      <div>
                        <span className="text-sm text-slate-200 font-medium">{item.name}</span>
                        {item.detail && (
                          <span className="text-xs text-slate-500 block">{item.detail}</span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                  <span className="text-xs text-slate-500">~{meal.kcal} kcal</span>
                </div>
                {meal.note && (
                  <div className="mt-2 text-xs text-amber-300/80 bg-amber-500/10 rounded-lg px-2.5 py-1.5">
                    💡 {meal.note}
                  </div>
                )}
              </div>
            ) : null
          )}
        </div>
      )}
    </div>
  );
}
