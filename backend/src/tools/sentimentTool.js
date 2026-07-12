/**
 * Analyzes market sentiment from news and web search results.
 * Determines whether the overall sentiment is bullish, bearish, or neutral.
 */
export function analyzeSentiment(news, searchResults) {
  const bullishKeywords = [
    'growth', 'profit', 'record', 'beat', 'upgrade', 'positive',
    'innovation', 'expansion', 'partnership', 'acquisition', 'bullish',
    'outperform', 'dividend', 'buyback', 'strong', 'momentum',
  ];

  const bearishKeywords = [
    'decline', 'loss', 'downgrade', 'investigation', 'lawsuit', 'negative',
    'bearish', 'underperform', 'debt', 'layoff', 'restructuring',
    'volatility', 'risk', 'warning', 'probe', 'scandal', 'fine',
  ];

  const allTexts = [
    ...news.map((n) => `${n.title} ${n.content}`),
    searchResults.summary,
    ...searchResults.results.map((r) => `${r.title} ${r.content}`),
  ];

  const fullText = allTexts.join(' ').toLowerCase();
  const words = fullText.split(/\s+/);
  const wordCount = words.length;

  let bullishCount = 0;
  let bearishCount = 0;

  bullishKeywords.forEach((kw) => {
    const regex = new RegExp(`\\b${kw}\\b`, 'gi');
    const matches = fullText.match(regex);
    if (matches) bullishCount += matches.length;
  });

  bearishKeywords.forEach((kw) => {
    const regex = new RegExp(`\\b${kw}\\b`, 'gi');
    const matches = fullText.match(regex);
    if (matches) bearishCount += matches.length;
  });

  const totalKeywords = bullishCount + bearishCount;
  const sentimentScore = totalKeywords > 0
    ? ((bullishCount - bearishCount) / totalKeywords) * 100
    : 0;

  let label = 'Neutral';
  if (sentimentScore > 20) label = 'Bullish';
  else if (sentimentScore > 5) label = 'Slightly Bullish';
  else if (sentimentScore < -20) label = 'Bearish';
  else if (sentimentScore < -5) label = 'Slightly Bearish';

  return {
    score: Math.round(sentimentScore),
    label,
    bullishSignals: bullishCount,
    bearishSignals: bearishCount,
    totalArticles: news.length,
  };
}