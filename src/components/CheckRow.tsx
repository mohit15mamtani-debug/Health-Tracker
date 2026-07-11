import type { ReactNode } from 'react';
import { Check } from 'lucide-react';

interface CheckRowProps {
  checked: boolean;
  onToggle: () => void;
  title: string;
  subtitle?: string;
  time?: string;
  color?: string;
  icon?: ReactNode;
}

export function CheckRow({ checked, onToggle, title, subtitle, time, color = '#38d9a9', icon }: CheckRowProps) {
  return (
    <button
      onClick={onToggle}
      className={`w-full flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition-all ${
        checked
          ? 'bg-emerald-500/10 border-emerald-500/40'
          : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
      }`}
    >
      <div
        className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all ${
          checked ? 'scale-100' : 'scale-95'
        }`}
        style={{
          borderColor: checked ? color : '#3a4360',
          backgroundColor: checked ? color : 'transparent',
        }}
      >
        {checked && <Check size={14} strokeWidth={3} className="text-slate-950" />}
      </div>
      {icon && <div className="flex-shrink-0 text-lg">{icon}</div>}
      <div className="flex-1 min-w-0">
        <div className={`text-sm font-semibold ${checked ? 'text-slate-300 line-through' : 'text-slate-100'}`}>
          {title}
        </div>
        {subtitle && <div className="text-xs text-slate-500 mt-0.5">{subtitle}</div>}
      </div>
      {time && <div className="text-[11px] font-mono text-slate-500 flex-shrink-0">{time}</div>}
    </button>
  );
}
