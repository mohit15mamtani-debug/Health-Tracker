export function StreakBadge({ current, longest }: { current: number; longest: number }) {
  return (
    <div className="flex items-center gap-3 bg-slate-900/60 border border-slate-800 rounded-2xl px-4 py-2.5">
      <div className="text-2xl">{current > 0 ? '🔥' : '💤'}</div>
      <div>
        <div className="text-lg font-bold text-slate-50 leading-tight">
          {current} <span className="text-xs text-slate-400 font-normal">day streak</span>
        </div>
        <div className="text-[11px] text-slate-500">Best: {longest} days</div>
      </div>
    </div>
  );
}
