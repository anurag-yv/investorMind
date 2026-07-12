/**
 * Calculates an investment score (0-100) based on financial health,
 * market sentiment, growth potential, and risk factors.
 * Higher scores indicate stronger investment potential.
 */
export function calculateScore(financialData, sentiment, swot) {
  let score = 50;
  const details = [];
  const hasFinancials = !!financialData;
  const hasSentiment = !!sentiment;

  // Base shift when data is thin: rely more on sentiment/news signals
  if (!hasFinancials && hasSentiment) {
    const swing = Math.round(((sentiment.score + 100) / 200) * 20) - 10;
    score += swing;
    details.push('Limited financial data; leaning on market sentiment');
  }

  // Financial health (0-25 points)
  if (hasFinancials) {
    let financialScore = 0;

    if (financialData.profitMargins > 0.15) {
      financialScore += 6;
      details.push('Strong profit margins');
    } else if (financialData.profitMargins > 0.05) {
      financialScore += 3;
      details.push('Adequate profit margins');
    }

    if (financialData.revenueGrowth > 0.15) {
      financialScore += 6;
      details.push('Strong revenue growth');
    } else if (financialData.revenueGrowth > 0) {
      financialScore += 3;
      details.push('Positive revenue growth');
    }

    if (financialData.returnOnEquity > 0.2) {
      financialScore += 5;
      details.push('Excellent return on equity');
    } else if (financialData.returnOnEquity > 0.1) {
      financialScore += 2;
    }

    if (financialData.debtToEquity < 0.5 && financialData.debtToEquity !== null) {
      financialScore += 4;
      details.push('Low debt-to-equity ratio');
    } else if (financialData.debtToEquity < 1) {
      financialScore += 2;
    }

    if (financialData.freeCashflow > 0) {
      financialScore += 4;
      details.push('Positive free cash flow');
    }

    score += Math.min(financialScore, 25);
  }

  // Sentiment (0-20 points)
  if (hasSentiment) {
    // sentiment.score is -100..100
    const sentimentScore = Math.round(((sentiment.score + 100) / 200) * 20);
    score += Math.min(sentimentScore, 20);
    if (sentiment.label === 'Bullish') details.push('Bullish market sentiment');
    if (sentiment.label === 'Bearish') details.push('Bearish market sentiment');
  }

  // Growth potential (0-30 points)
  let growthScore = 0;

  if (hasFinancials) {
    if (financialData?.revenueGrowth > 0.2) growthScore += 8;
    else if (financialData?.revenueGrowth > 0.1) growthScore += 5;
    else if (financialData?.revenueGrowth > 0) growthScore += 2;

    if (financialData?.forwardPe && financialData?.peRatio) {
      const peRatio = financialData.forwardPe / financialData.peRatio;
      if (peRatio < 1 && financialData.revenueGrowth > 0) {
        growthScore += 8;
        details.push('Forward P/E lower than trailing — earnings growth expected');
      }
    }

    if (financialData?.marketCap < 1e10) growthScore += 4;
    if (financialData?.sector?.toLowerCase().includes('technology')) growthScore += 5;
    if (financialData?.sector?.toLowerCase().includes('healthcare')) growthScore += 3;
  } else if (hasSentiment) {
    // Without financials, derive growth signal from sentiment volume
    growthScore += Math.max(0, Math.round(sentiment.totalArticles / 5));
    details.push('Growth signal inferred from news volume');
  }

  score += Math.min(growthScore, 30);

  // Risk assessment (0-25 points, can subtract)
  let riskScore = 0;

  if (hasFinancials) {
    if (financialData?.beta < 0.8) {
      riskScore += 7;
      details.push('Low volatility stock');
    } else if (financialData?.beta < 1.2) {
      riskScore += 4;
    } else if (financialData?.beta > 2) {
      riskScore -= 5;
      details.push('High volatility stock');
    }

    if (financialData?.debtToEquity < 0.3) riskScore += 6;
    else if (financialData?.debtToEquity > 2) riskScore -= 5;
  }

  if (sentiment?.label === 'Bearish') riskScore -= 3;
  if (sentiment?.label === 'Bullish') riskScore += 2;

  const swotThreats = swot?.threats?.length || 0;
  const swotStrengths = swot?.strengths?.length || 0;
  if (swotThreats <= 1 && swotStrengths >= 3) riskScore += 4;
  else if (swotThreats >= 4) riskScore -= 3;

  score += Math.max(Math.min(riskScore, 25), -15);

  score = Math.max(0, Math.min(100, Math.round(score)));

  let recommendation;
  if (score >= 70) recommendation = 'Invest';
  else if (score >= 45) recommendation = 'Hold';
  else recommendation = 'Pass';

  return {
    score,
    recommendation,
    details,
    maxScore: 100,
  };
}
