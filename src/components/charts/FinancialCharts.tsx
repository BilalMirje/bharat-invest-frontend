import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar, RadialBarChart, RadialBar, PolarAngleAxis,
} from 'recharts';
import type { FinancialData } from '@/api';

const axisStyle = { fontSize: 12, fill: '#64748b' };

const tooltipContentStyle = {
  borderRadius: 12,
  border: '1px solid #e2e8f0',
  boxShadow: '0 4px 12px -2px rgba(13,27,46,0.1)',
  fontSize: 13,
};

export function ProjectionChart({ data }: { data: FinancialData['projections'] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
        <XAxis dataKey="year" tick={axisStyle} axisLine={false} tickLine={false} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} tickFormatter={(v: number) => `₹${v}L`} width={56} />
        <Tooltip contentStyle={tooltipContentStyle} formatter={((value: number) => [`₹${value} L`, '']) as never} labelFormatter={((label: string) => label) as never} />
        <Legend wrapperStyle={{ fontSize: 13 }} />
        <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#2f7dfc" strokeWidth={2.5} dot={{ r: 4, fill: '#2f7dfc', strokeWidth: 0 }} activeDot={{ r: 6 }} />
        <Line type="monotone" dataKey="profit" name="Profit" stroke="#14b8a6" strokeWidth={2.5} dot={{ r: 4, fill: '#14b8a6', strokeWidth: 0 }} activeDot={{ r: 6 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function UnitEconomicsChart({ data }: { data: FinancialData['unitEconomics'] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -8 }} barGap={4}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
        <XAxis dataKey="metric" tick={axisStyle} axisLine={false} tickLine={false} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} width={48} />
        <Tooltip contentStyle={tooltipContentStyle} />
        <Legend wrapperStyle={{ fontSize: 13 }} />
        <Bar dataKey="value" name="This business" fill="#2f7dfc" radius={[6, 6, 0, 0]} maxBarSize={28} />
        <Bar dataKey="benchmark" name="Industry avg." fill="#cbd5e1" radius={[6, 6, 0, 0]} maxBarSize={28} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ScoreGauge({ score }: { score: number }) {
  const color = score >= 85 ? '#10b981' : score >= 70 ? '#2f7dfc' : '#f59e0b';
  return (
    <div className="relative h-44 w-44">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          data={[{ value: score, fill: color }]}
          innerRadius="72%"
          outerRadius="100%"
          startAngle={210}
          endAngle={-30}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
          <RadialBar background={{ fill: '#e8edf5' }} dataKey="value" cornerRadius={12} />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-extrabold tabular-nums text-navy-900">{score}</span>
        <span className="text-xs font-medium text-navy-400">out of 100</span>
      </div>
    </div>
  );
}

export function SubScoreBar({ label, value }: { label: string; value: number }) {
  const color = value >= 85 ? 'bg-emerald-500' : value >= 70 ? 'bg-primary-500' : 'bg-amber-500';
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-navy-600">{label}</span>
        <span className="font-semibold tabular-nums text-navy-900">{value}</span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-navy-100">
        <div className={`h-full rounded-full ${color} transition-all duration-700`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
