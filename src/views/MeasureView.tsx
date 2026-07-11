import { useMemo, useState } from 'react';
import { useAppStore, todayIso } from '../store/useAppStore';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import { Trash2, Plus } from 'lucide-react';
import { formatDisplayDate } from '../utils/dateUtils';

export function MeasureView() {
  const settings = useAppStore((s) => s.settings);
  const measurements = useAppStore((s) => s.measurements);
  const addMeasurement = useAppStore((s) => s.addMeasurement);
  const deleteMeasurement = useAppStore((s) => s.deleteMeasurement);

  const [weight, setWeight] = useState('');
  const [waist, setWaist] = useState('');
  const [date, setDate] = useState(todayIso());

  const sorted = useMemo(
    () => [...measurements].sort((a, b) => a.date.localeCompare(b.date)),
    [measurements]
  );

  const latest = sorted.at(-1);
  const totalLost = latest ? settings.startWeightKg - latest.weightKg : 0;
  const totalToLose = settings.startWeightKg - settings.goalWeightKg;
  const pctToGoal = totalToLose > 0 ? Math.min(100, Math.max(0, (totalLost / totalToLose) * 100)) : 0;

  const chartData = sorted.map((m) => ({
    date: formatDisplayDate(m.date),
    weight: m.weightKg,
    waist: m.waistCm,
  }));

  const handleSubmit = () => {
    const w = parseFloat(weight);
    if (Number.isNaN(w) || w <= 0) return;
    addMeasurement({
      date,
      weightKg: w,
      waistCm: waist ? parseFloat(waist) : undefined,
    });
    setWeight('');
    setWaist('');
  };

  return (
    <div className="max-w-md mx-auto px-4 pt-4 pb-28">
      <h1 className="text-lg font-bold text-slate-50 mb-1">Progress</h1>
      <p className="text-xs text-slate-500 mb-4">
        Weigh weekly, same day/time · Waist every 2 weeks (better fat-loss signal than scale alone)
      </p>

      {/* Progress summary */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 mb-4">
        <div className="flex items-end justify-between mb-3">
          <div>
            <div className="text-3xl font-bold text-slate-50">
              {latest ? latest.weightKg : settings.startWeightKg}
              <span className="text-sm text-slate-500 font-normal"> kg</span>
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              {totalLost > 0 ? `${totalLost.toFixed(1)} kg lost so far` : 'Starting point'}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-emerald-400">{settings.goalWeightKg} kg</div>
            <div className="text-[10px] text-slate-500">goal</div>
          </div>
        </div>
        <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
            style={{ width: `${pctToGoal}%` }}
          />
        </div>
        <div className="text-[11px] text-slate-500 mt-1.5">
          {pctToGoal.toFixed(0)}% of the way to {settings.goalWeightKg}kg
        </div>
      </div>

      {/* Chart */}
      {chartData.length > 1 && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 mb-4">
          <div className="text-sm font-bold text-slate-200 mb-2">Weight Trend</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38d9a9" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#38d9a9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1c2333" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis
                domain={['auto', 'auto']}
                tick={{ fontSize: 10, fill: '#64748b' }}
                axisLine={false}
                tickLine={false}
                width={35}
              />
              <ReferenceLine
                y={settings.goalWeightKg}
                stroke="#f472b6"
                strokeDasharray="4 4"
                label={{ value: 'Goal', fontSize: 10, fill: '#f472b6', position: 'insideTopRight' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f1420',
                  border: '1px solid #1c2333',
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
              <Area type="monotone" dataKey="weight" stroke="#38d9a9" fill="url(#weightGradient)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Log new */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 mb-4">
        <div className="text-sm font-bold text-slate-200 mb-3">Log a check-in</div>
        <div className="grid grid-cols-2 gap-2 mb-2">
          <div>
            <label className="text-[11px] text-slate-500 block mb-1">Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="e.g. 123.4"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-500 block mb-1">Waist (cm)</label>
            <input
              type="number"
              value={waist}
              onChange={(e) => setWaist(e.target.value)}
              placeholder="optional"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>
        <div className="mb-3">
          <label className="text-[11px] text-slate-500 block mb-1">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
          />
        </div>
        <button
          onClick={handleSubmit}
          disabled={!weight}
          className="w-full flex items-center justify-center gap-1.5 bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-semibold text-sm py-2.5 rounded-xl transition-colors"
        >
          <Plus size={16} /> Log Entry
        </button>
      </div>

      {/* History */}
      <div className="space-y-2">
        <div className="text-sm font-bold text-slate-200 px-1 mb-2">History</div>
        {sorted.length === 0 && (
          <div className="text-xs text-slate-500 px-1">No entries yet — log your first check-in above.</div>
        )}
        {[...sorted].reverse().map((m) => (
          <div
            key={m.id}
            className="flex items-center justify-between bg-slate-900/60 border border-slate-800 rounded-xl px-3.5 py-2.5"
          >
            <div>
              <div className="text-sm font-semibold text-slate-100">
                {m.weightKg} kg
                {m.waistCm ? <span className="text-slate-500"> · {m.waistCm} cm waist</span> : null}
              </div>
              <div className="text-[11px] text-slate-500">{formatDisplayDate(m.date)}</div>
            </div>
            <button
              onClick={() => deleteMeasurement(m.id)}
              className="text-slate-600 hover:text-red-400 p-1.5"
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
