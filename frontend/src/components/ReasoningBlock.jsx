import ReactMarkdown from 'react-markdown';
import {
  formatCurrency,
  formatMarketCap,
  formatPercent,
  formatNumber,
} from '../utils/formatters';

/**
 * Builds a readable markdown summary from the structured research payload.
 * Keeps the UI independent of a live LLM call for the reasoning section.
 */
function buildReasoningMarkdown(report) {
  if (!report) return '';

  const { profile, financialData: f, marketSentiment, swot, investmentScore } = report;
  const name = profile?.name || report.company;
  const ticker = report.ticker || profile?.ticker;
  const rec = investmentScore?.recommendation || 'Hold';
  const score = investmentScore?.score ?? '—';

  const lines = [
    `## Investment Thesis — ${name} (${ticker})`,
    '',
    `**Recommendation: ${rec}** · Score **${score}/100**`,
    '',
    '### Company Overview',
    `${name} operates in the **${profile?.sector || 'a primary sector'}** sector` +
      (profile?.industry ? ` (${profile.industry})` : '') +
      `. Current price: **${profile?.currentPrice != null ? formatCurrency(profile.currentPrice, profile.currency) : '—'}**.`,
    '',
  ];

  if (f) {
    lines.push(
      '### Financial Health',
      `- Market cap: **${formatMarketCap(f.marketCap)}**`,
      `- Profit margin: **${formatPercent(f.profitMargins)}**`,
      `- Revenue growth: **${formatPercent(f.revenueGrowth)}**`,
      `- ROE: **${formatPercent(f.returnOnEquity)}**`,
      `- Debt/Equity: **${formatNumber(f.debtToEquity)}**`,
      `- Free cash flow: **${formatMarketCap(f.freeCashflow)}**`,
      ''
    );
  } else if (!profile?.currentPrice && !profile?.sector) {
    lines.push(
      '### Financial Health',
      'Financial data is currently limited. The score shown leans more on sentiment coverage and market signals.',
      ''
    );
  }

  if (marketSentiment) {
    lines.push(
      '### Market Sentiment',
      `Overall tone is **${marketSentiment.label}** (score ${marketSentiment.score > 0 ? '+' : ''}${marketSentiment.score}), based on ${marketSentiment.totalArticles} recent articles with ${marketSentiment.bullishSignals} bullish and ${marketSentiment.bearishSignals} bearish signals.`,
      ''
    );
  }

  if (swot) {
    lines.push('### Key Strengths');
    (swot.strengths || []).forEach((s) => lines.push(`- ${s}`));
    lines.push('', '### Key Risks');
    (swot.threats || []).forEach((t) => lines.push(`- ${t}`));
    lines.push('', '### Weaknesses');
    (swot.weaknesses || []).forEach((w) => lines.push(`- ${w}`));
    lines.push('');
  }

  if (investmentScore?.details?.length) {
    lines.push('### Scoring Drivers');
    investmentScore.details.forEach((d) => lines.push(`- ${d}`));
    lines.push('');
  }

  lines.push(
    '### Verdict',
    rec === 'Invest'
      ? `The data supports an **Invest** stance. Fundamentals, sentiment, and risk profile align favorably for ${name}.`
      : rec === 'Hold'
      ? `A **Hold** stance is appropriate. Mixed signals suggest monitoring rather than aggressive positioning in ${name}.`
      : `A **Pass** is recommended. Material concerns outweigh the upside case for ${name} at this time.`,
    '',
    '*This analysis is generated for research purposes and is not financial advice.*'
  );

  return lines.join('\n');
}

export default function ReasoningBlock({ report }) {
  const markdown = buildReasoningMarkdown(report);
  if (!markdown) return null;

  return (
    <div className="glass-card p-6">
      <p className="section-title">Research Summary</p>
      <div className="markdown-body">
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </div>
    </div>
  );
}
