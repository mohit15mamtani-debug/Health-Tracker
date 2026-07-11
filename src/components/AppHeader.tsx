import { BookOpenText } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800 px-4 py-3">
      <div className="max-w-md mx-auto flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center">
          <BookOpenText size={16} className="text-slate-950" />
        </div>
        <div>
          <div className="text-sm font-bold text-slate-50 leading-tight">Obesity Code Tracker</div>
          <div className="text-[10px] text-slate-500 leading-tight">125 → 95 kg · Insulin-first protocol</div>
        </div>
      </div>
    </header>
  );
}
