import { Home, UtensilsCrossed, Pill, Dumbbell, LineChart, Trophy } from 'lucide-react';

export type TabKey = 'today' | 'meals' | 'supplements' | 'workouts' | 'measure' | 'achievements';

interface NavItem {
  key: TabKey;
  label: string;
  icon: typeof Home;
}

const NAV_ITEMS: NavItem[] = [
  { key: 'today', label: 'Today', icon: Home },
  { key: 'meals', label: 'Meals', icon: UtensilsCrossed },
  { key: 'supplements', label: 'Supps', icon: Pill },
  { key: 'workouts', label: 'Train', icon: Dumbbell },
  { key: 'measure', label: 'Progress', icon: LineChart },
  { key: 'achievements', label: 'Awards', icon: Trophy },
];

export function BottomNav({ active, onChange }: { active: TabKey; onChange: (t: TabKey) => void }) {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 bg-slate-950/95 backdrop-blur border-t border-slate-800 px-1 pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-md mx-auto grid grid-cols-6">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onChange(item.key)}
              className="flex flex-col items-center justify-center gap-0.5 py-2.5 relative"
            >
              <Icon
                size={20}
                strokeWidth={isActive ? 2.5 : 2}
                className={isActive ? 'text-emerald-400' : 'text-slate-500'}
              />
              <span
                className={`text-[10px] font-medium ${
                  isActive ? 'text-emerald-400' : 'text-slate-500'
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <div className="absolute top-0 w-8 h-0.5 rounded-full bg-emerald-400" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
