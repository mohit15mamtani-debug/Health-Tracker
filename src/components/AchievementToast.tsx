import { useEffect, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { ACHIEVEMENTS } from '../data/gamification';

export function AchievementToast() {
  const newlyUnlocked = useAppStore((s) => s.newlyUnlocked);
  const clearNewlyUnlocked = useAppStore((s) => s.clearNewlyUnlocked);
  const [queue, setQueue] = useState<string[]>([]);

  useEffect(() => {
    if (newlyUnlocked.length > 0) {
      setQueue((q) => [...q, ...newlyUnlocked]);
      clearNewlyUnlocked();
    }
  }, [newlyUnlocked, clearNewlyUnlocked]);

  useEffect(() => {
    if (queue.length === 0) return;
    const timer = setTimeout(() => setQueue((q) => q.slice(1)), 3200);
    return () => clearTimeout(timer);
  }, [queue]);

  if (queue.length === 0) return null;
  const achievement = ACHIEVEMENTS.find((a) => a.id === queue[0]);
  if (!achievement) return null;

  return (
    <div className="fixed inset-x-0 top-16 z-[60] flex justify-center px-4 pointer-events-none">
      <div className="animate-pop flex items-center gap-3 bg-gradient-to-r from-amber-500 to-pink-500 text-white px-4 py-3 rounded-2xl shadow-2xl shadow-amber-500/40 max-w-sm">
        <span className="text-3xl">{achievement.icon}</span>
        <div>
          <div className="text-[10px] uppercase tracking-wide opacity-80 font-bold">
            Achievement Unlocked
          </div>
          <div className="font-bold leading-tight">{achievement.title}</div>
          <div className="text-xs opacity-90 leading-tight">{achievement.description}</div>
        </div>
      </div>
    </div>
  );
}
