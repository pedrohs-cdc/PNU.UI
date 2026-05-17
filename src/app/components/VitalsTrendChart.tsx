import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceArea,
} from "recharts";
import { Activity, TrendingUp, TrendingDown } from "lucide-react";

type Metric = "pa" | "glicemia" | "peso";

const DATA = [
  { date: "Jan", pa: 158, glicemia: 178, peso: 78.2 },
  { date: "Fev", pa: 152, glicemia: 182, peso: 77.6 },
  { date: "Mar", pa: 148, glicemia: 175, peso: 77.1 },
  { date: "Abr", pa: 144, glicemia: 170, peso: 76.5 },
  { date: "Mai", pa: 138, glicemia: 168, peso: 76.0 },
];

const META: Record<
  Metric,
  { label: string; unit: string; color: string; ref: [number, number]; current: number; delta: number }
> = {
  pa: { label: "Pressão sistólica", unit: "mmHg", color: "#0F52BA", ref: [110, 130], current: 138, delta: -20 },
  glicemia: { label: "Glicemia", unit: "mg/dL", color: "#22A06B", ref: [70, 110], current: 168, delta: -10 },
  peso: { label: "Peso", unit: "kg", color: "#A855F7", ref: [70, 75], current: 76.0, delta: -2.2 },
};

export function VitalsTrendChart() {
  const [metric, setMetric] = useState<Metric>("pa");
  const m = META[metric];

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 text-slate-500">
            <Activity className="w-4 h-4" />
            <span>Tendência de sinais vitais</span>
          </div>
          <h3 className="text-slate-900 mt-1" style={{ fontWeight: 600 }}>
            Evolução · últimos 5 meses
          </h3>
        </div>
        <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
          {(Object.keys(META) as Metric[]).map((k) => (
            <button
              key={k}
              onClick={() => setMetric(k)}
              aria-pressed={metric === k}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                metric === k
                  ? "bg-white text-[#0F52BA] shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {META[k].label.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-baseline gap-3 mb-4">
        <span className="text-slate-900 tracking-tight" style={{ fontSize: "2rem", fontWeight: 600 }}>
          {m.current}
        </span>
        <span className="text-slate-500">{m.unit}</span>
        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md ${
            m.delta < 0 ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
          }`}
        >
          {m.delta < 0 ? (
            <TrendingDown className="w-3 h-3" />
          ) : (
            <TrendingUp className="w-3 h-3" />
          )}
          {m.delta > 0 ? "+" : ""}
          {m.delta}
        </span>
        <span className="text-slate-500">
          referência: {m.ref[0]}–{m.ref[1]} {m.unit}
        </span>
      </div>

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id={`grad-${metric}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={m.color} stopOpacity={0.35} />
                <stop offset="100%" stopColor={m.color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
            <XAxis dataKey="date" stroke="#94A3B8" tickLine={false} axisLine={false} />
            <YAxis stroke="#94A3B8" tickLine={false} axisLine={false} />
            <ReferenceArea
              y1={m.ref[0]}
              y2={m.ref[1]}
              fill="#22A06B"
              fillOpacity={0.07}
              ifOverflow="extendDomain"
            />
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #E2E8F0",
                boxShadow: "0 8px 24px -12px rgba(15,23,42,0.18)",
              }}
              formatter={(v: number) => [`${v} ${m.unit}`, m.label]}
            />
            <Area
              type="monotone"
              dataKey={metric}
              stroke={m.color}
              strokeWidth={2.5}
              fill={`url(#grad-${metric})`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex items-center gap-2 text-slate-500">
        <span className="w-2 h-2 rounded-sm bg-emerald-200" /> Faixa de referência clínica
      </div>
    </div>
  );
}
