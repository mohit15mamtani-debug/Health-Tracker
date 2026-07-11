import { formatDuration } from '../utils/dateUtils';
import type { FastingClockResult } from '../hooks/useFastingClock';

export function FastingRing({ clock }: { clock: FastingClockResult }) {
  const size = 220;
  const stroke = 14;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (clock.progressPct / 100) * circumference;

  const color = clock.isFasting ? '#38d9a9' : '#ffa94d';

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="#1c2333"
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000"
          style={{ filter: `drop-shadow(0 0 6px ${color}66)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <div
          className="text-[11px] font-bold uppercase tracking-wide mb-1"
          style={{ color }}
        >
          {clock.isFasting ? 'FASTING' : 'EATING WINDOW'}
        </div>
        <div className="text-2xl font-mono font-bold text-slate-50 tabular-nums">
          {formatDuration(clock.elapsedMs)}
        </div>
        <div className="text-[11px] text-slate-500 mt-1">
          {clock.remainingMs > 0
            ? `${formatDuration(clock.remainingMs)} remaining`
            : 'Target reached 🎉'}
        </div>
      </div>
    </div>
  );
}
