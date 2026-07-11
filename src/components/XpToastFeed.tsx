import { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';

export function XpToastFeed() {
  const xpFeed = useAppStore((s) => s.xpFeed);
  const dismissXpEvent = useAppStore((s) => s.dismissXpEvent);

  useEffect(() => {
    if (xpFeed.length === 0) return;
    const timers = xpFeed.map((e) =>
      setTimeout(() => dismissXpEvent(e.id), 1200)
    );
    return () => timers.forEach(clearTimeout);
  }, [xpFeed, dismissXpEvent]);

  return (
    <div className="fixed top-3 right-3 z-50 flex flex-col items-end gap-1 pointer-events-none">
      {xpFeed.map((e) => (
        <div
          key={e.id}
          className="animate-xpfloat bg-emerald-500/90 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-emerald-500/30"
        >
          +{e.amount} XP · {e.label}
        </div>
      ))}
    </div>
  );
}
