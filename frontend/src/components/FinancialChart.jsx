import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { formatPercent } from '../utils/formatters';

export default function FinancialChart({ data }) {
  if (!data) return null;

  const chartData = [
    {
      name: 'Gross',
      value: data.grossMargins != null ? data.grossMargins * 100 : 0,
      fill: '#6366f1',
    },
    {
      name: 'Operating',
      value: data.operatingMargins != null ? data.operatingMargins * 100 : 0,
      fill: '#818cf8',
    },
    {
      name: 'Profit',
      value: data.profitMargins != null ? data.profitMargins * 100 : 0,
      fill: '#a5b4fc',
    },
    {
      name: 'Rev Growth',
      value: data.revenueGrowth != null ? data.revenueGrowth * 100 : 0,
      fill: data.revenueGrowth >= 0 ? '#34d399' : '#fb7185',
    },
  ].filter((d) => d.value !== 0 || data.grossMargins != null);

  if (chartData.length === 0) return null;

  return (
    <div className="glass-card p-5">
      <p className="section-title">Margin & Growth Profile</p>
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <XAxis
              dataKey="name"
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v.toFixed(0)}%`}
            />
            <Tooltip
              contentStyle={{
                background: '#1a1a23',
                border: '1px solid #2a2a35',
                borderRadius: 12,
                fontSize: 13,
              }}
              labelStyle={{ color: '#9ca3af' }}
              formatter={(value) => [`${Number(value).toFixed(1)}%`, '']}
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={48}>
              {chartData.map((entry, i) => (
                <Cell key={i} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      {data.revenueGrowth != null && (
        <p className="text-xs text-gray-500 mt-2 text-center">
          Revenue growth: {formatPercent(data.revenueGrowth)}
        </p>
      )}
    </div>
  );
}
