import { useAppStore } from '../store/useAppStore';
import { ACHIEVEMENTS } from '../data/gamification';
import { LEVELS, getLevelForXp } from '../data/gamification';

export function AchievementsView() {
  const unlocked = useAppStore((s) => s.unlockedAchievements);
  const xp = useAppStore((s) => s.xp);
  const currentLevel = getLevelForXp(xp);

  return (
    <div className="max-w-md mx-auto px-4 pt-4 pb-28">
      <h1 className="text-lg font-bold text-slate-50 mb-1">Achievements</h1>
      <p className="text-xs text-slate-500 mb-4">
        {unlocked.length} / {ACHIEVEMENTS.length} unlocked
      </p>

      <div className="grid grid-cols-2 gap-2.5 mb-6">
        {ACHIEVEMENTS.map((a) => {
          const isUnlocked = unlocked.includes(a.id);
          return (
            <div
              key={a.id}
              className={`rounded-2xl p-3.5 border text-center transition-all ${
                isUnlocked
                  ? 'bg-gradient-to-br from-amber-500/15 to-pink-500/15 border-amber-500/30'
                  : 'bg-slate-900/40 border-slate-800 opacity-50'
              }`}
            >
              <div className="text-3xl mb-1.5">{isUnlocked ? a.icon : '🔒'}</div>
              <div className="text-xs font-bold text-slate-100 leading-tight">{a.title}</div>
              <div className="text-[10px] text-slate-500 mt-1 leading-tight">{a.description}</div>
            </div>
          );
        })}
      </div>

      <div className="text-sm font-bold text-slate-200 mb-2 px-1">Level Ladder</div>
      <div className="space-y-1.5">
        {LEVELS.map((lvl) => {
          const isCurrent = lvl.level === currentLevel.level;
          const isPast = xp >= lvl.minXp;
          return (
            <div
              key={lvl.level}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 border ${
                isCurrent
                  ? 'border-emerald-500/50 bg-emerald-500/10'
                  : isPast
                  ? 'border-slate-800 bg-slate-900/40'
                  : 'border-slate-800/50 bg-slate-900/20 opacity-50'
              }`}
            >
              <span
                className="text-xs font-bold w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: lvl.color + '33', color: lvl.color }}
              >
                {lvl.level}
              </span>
              <div className="flex-1">
                <div className="text-sm font-semibold text-slate-100">{lvl.title}</div>
                <div className="text-[11px] text-slate-500">{lvl.minXp} XP required</div>
              </div>
              {isCurrent && <span className="text-[10px] font-bold text-emerald-400">YOU ARE HERE</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
