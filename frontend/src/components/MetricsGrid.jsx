import {
  formatCurrency,
  formatNumber,
  formatPercent,
  formatMarketCap,
} from '../utils/formatters';

function MetricCard({ label, value, sub }) {
  return (
    <div className="glass-card p-4">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className="text-lg font-semibold text-gray-100 font-mono">{value}</p>
      {sub && <p className="text-xs text-gray-500 mt-0.5">{sub}</p>}
    </div>
  );
}

export default function MetricsGrid({ data }) {
  if (!data) return null;

  const metrics = [
    {
      label: 'Market Cap',
      value: formatMarketCap(data.marketCap),
    },
    {
      label: 'Price',
      value: formatCurrency(data.currentPrice, data.currency),
    },
    {
      label: 'P/E Ratio',
      value: formatNumber(data.peRatio),
      sub: data.forwardPe != null ? `Fwd ${formatNumber(data.forwardPe)}` : null,
    },
    {
      label: 'EPS',
      value: formatNumber(data.eps),
    },
    {
      label: 'Revenue',
      value: formatMarketCap(data.revenue),
      sub: data.revenueGrowth != null ? `Growth ${formatPercent(data.revenueGrowth)}` : null,
    },
    {
      label: 'Profit Margin',
      value: formatPercent(data.profitMargins),
    },
    {
      label: 'ROE',
      value: formatPercent(data.returnOnEquity),
    },
    {
      label: 'Debt / Equity',
      value: formatNumber(data.debtToEquity),
    },
    {
      label: 'Free Cash Flow',
      value: formatMarketCap(data.freeCashflow),
    },
    {
      label: 'Beta',
      value: formatNumber(data.beta),
    },
    {
      label: '52W High',
      value: formatCurrency(data.fiftyTwoWeekHigh, data.currency),
    },
    {
      label: '52W Low',
      value: formatCurrency(data.fiftyTwoWeekLow, data.currency),
    },
  ];

  return (
    <div>
      <p className="section-title">Financial Metrics</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {metrics.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </div>
    </div>
  );
}
