/**
 * Shared formatting helpers for financial metrics and display values.
 */

export function formatCurrency(value, currency = 'USD') {
  if (value == null || Number.isNaN(value)) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    notation: value >= 1e9 ? 'compact' : 'standard',
    maximumFractionDigits: value >= 1e9 ? 2 : 2,
  }).format(value);
}

export function formatNumber(value, decimals = 2) {
  if (value == null || Number.isNaN(value)) return '—';
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: decimals,
    notation: Math.abs(value) >= 1e9 ? 'compact' : 'standard',
  }).format(value);
}

export function formatPercent(value, decimals = 1) {
  if (value == null || Number.isNaN(value)) return '—';
  // Accept both 0.15 and 15 as inputs
  const normalized = Math.abs(value) <= 1 ? value * 100 : value;
  return `${normalized >= 0 ? '' : ''}${normalized.toFixed(decimals)}%`;
}

export function formatMarketCap(value) {
  if (value == null || Number.isNaN(value)) return '—';
  if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
  return formatCurrency(value);
}

export function scoreColor(score) {
  if (score >= 70) return 'text-emerald-400';
  if (score >= 45) return 'text-amber-400';
  return 'text-rose-400';
}

export function scoreBg(score) {
  if (score >= 70) return 'bg-emerald-500/15 border-emerald-500/30';
  if (score >= 45) return 'bg-amber-500/15 border-amber-500/30';
  return 'bg-rose-500/15 border-rose-500/30';
}

export function recommendationColor(rec) {
  if (rec === 'Invest') return 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30';
  if (rec === 'Hold') return 'text-amber-400 bg-amber-500/15 border-amber-500/30';
  return 'text-rose-400 bg-rose-500/15 border-rose-500/30';
}
