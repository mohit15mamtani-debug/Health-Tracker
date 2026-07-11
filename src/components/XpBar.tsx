import { getLevelForXp, getNextLevel } from '../data/gamification';

export function XpBar({ xp }: { xp: number }) {
  const level = getLevelForXp(xp);
  const next = getNextLevel(xp);
  const pct = next
    ? Math.min(100, ((xp - level.minXp) / (next.minXp - level.minXp)) * 100)
    : 100;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full"
            style={{ backgroundColor: level.color + '33', color: level.color }}
          >
            LV {level.level}
          </span>
          <span className="text-sm font-semibold text-slate-100">{level.title}</span>
        </div>
        <span className="text-xs text-slate-400 font-mono">{xp} XP</span>
      </div>
      <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${level.color}88, ${level.color})`,
          }}
        />
      </div>
      {next && (
        <div className="text-[11px] text-slate-500 mt-1">
          {next.minXp - xp} XP to <span className="text-slate-400">{next.title}</span>
        </div>
      )}
    </div>
  );
}
