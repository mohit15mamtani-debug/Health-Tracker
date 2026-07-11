import { useAppStore, todayIso } from '../store/useAppStore';
import { SUPPLEMENTS } from '../data/supplements';
import { CheckRow } from '../components/CheckRow';
import { getDayKey } from '../utils/dateUtils';

export function SupplementsView() {
  const today = todayIso();
  const dayKey = getDayKey(new Date());
  const log = useAppStore((s) => s.getLog(today));
  const toggleSupplement = useAppStore((s) => s.toggleSupplement);

  const isB12Day = ['mon', 'wed', 'fri', 'sat'].includes(dayKey);

  return (
    <div className="max-w-md mx-auto px-4 pt-4 pb-28">
      <h1 className="text-lg font-bold text-slate-50 mb-1">Supplement Stack</h1>
      <p className="text-xs text-slate-500 mb-4">Daily + rotating doses, tap to log today's intake</p>

      <div className="space-y-2.5">
        {SUPPLEMENTS.map((sup) => {
          const skippedToday = sup.key === 'b12' && !isB12Day;
          return (
            <div key={sup.key} className={skippedToday ? 'opacity-40' : ''}>
              <CheckRow
                checked={!!log.supplements[sup.key]}
                onToggle={() => !skippedToday && toggleSupplement(today, sup.key)}
                title={sup.name}
                subtitle={`${sup.dose} · ${sup.timing}${skippedToday ? ' · Not scheduled today' : ''}`}
                color={sup.color}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-6 bg-slate-900/60 border border-slate-800 rounded-2xl p-4">
        <div className="text-sm font-bold text-slate-200 mb-2">Why the timing matters</div>
        <ul className="text-xs text-slate-400 space-y-1.5 leading-relaxed">
          <li>• <span className="text-slate-200 font-medium">Protein shake + coffee</span> moved to Meal 1 (noon) — keeps caffeine away from bedtime and consolidates an insulin-spike event into your main meal instead of a separate one.</li>
          <li>• <span className="text-slate-200 font-medium">Magnesium</span> at night helps with sleep quality and muscle cramps — especially useful alongside fasting days.</li>
          <li>• <span className="text-slate-200 font-medium">Omega-3 & D3</span> are fat-soluble — taken with a meal containing fat (paneer, oil in sabzi) for better absorption.</li>
          <li>• <span className="text-slate-200 font-medium">Creatine</span> post-workout, timing is flexible — consistency matters more than exact minute.</li>
        </ul>
      </div>
    </div>
  );
}
