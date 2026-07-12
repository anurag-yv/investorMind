/**
 * Generates a SWOT analysis from collected research data.
 * Strengths, weaknesses, opportunities, and threats are derived
 * from financial metrics, news sentiment, and market position.
 */
export function generateSwot(financialData, sentiment, news, competitors) {
  const strengths = [];
  const weaknesses = [];
  const opportunities = [];
  const threats = [];

  // Derive from financial data
  if (financialData) {
    if (financialData.profitMargins > 0.1) {
      strengths.push(`Healthy profit margin of ${(financialData.profitMargins * 100).toFixed(1)}%`);
    }
    if (financialData.revenueGrowth > 0.1) {
      strengths.push(`Strong revenue growth of ${(financialData.revenueGrowth * 100).toFixed(1)}%`);
    }
    if (financialData.returnOnEquity > 0.15) {
      strengths.push(`Strong return on equity of ${(financialData.returnOnEquity * 100).toFixed(1)}%`);
    }
    if (financialData.marketCap > 1e12) {
      strengths.push('Mega-cap company with significant market influence');
    } else if (financialData.marketCap > 1e10) {
      strengths.push('Large-cap company with established market presence');
    } else if (financialData.marketCap > 1e9) {
      strengths.push('Mid-cap company with growth potential');
    }
    if (financialData.debtToEquity < 0.5 && financialData.debtToEquity !== null) {
      strengths.push(`Low debt-to-equity ratio of ${financialData.debtToEquity.toFixed(2)}, indicating conservative leverage`);
    }
    if (financialData.freeCashflow > 0) {
      strengths.push('Positive free cash flow generation');
    }
    if (financialData.beta < 1 && financialData.beta !== null) {
      strengths.push(`Low volatility with beta of ${financialData.beta.toFixed(2)}`);
    }
    if (financialData.eps > 0 && financialData.eps !== null) {
      strengths.push(`Positive earnings per share of $${financialData.eps.toFixed(2)}`);
    }

    if (financialData.profitMargins < 0.05 && financialData.profitMargins !== null) {
      weaknesses.push(`Thin profit margins at ${(financialData.profitMargins * 100).toFixed(1)}%`);
    }
    if (financialData.revenueGrowth < 0 && financialData.revenueGrowth !== null) {
      weaknesses.push(`Declining revenue (${(financialData.revenueGrowth * 100).toFixed(1)}% growth)`);
    }
    if (financialData.debtToEquity > 1.5) {
      weaknesses.push(`High debt-to-equity ratio of ${financialData.debtToEquity.toFixed(2)}`);
    }
    if (financialData.peRatio > 40 && financialData.peRatio !== null) {
      weaknesses.push(`Premium valuation with P/E ratio of ${financialData.peRatio.toFixed(1)}`);
    }
    if (financialData.beta > 1.5 && financialData.beta !== null) {
      weaknesses.push(`High volatility with beta of ${financialData.beta.toFixed(2)}`);
    }
    if (financialData.currentPrice === null || financialData.currentPrice === undefined) {
      weaknesses.push('Current stock price data unavailable');
    }
  }

  // Derive from sentiment
  if (sentiment) {
    if (sentiment.label === 'Bullish') {
      opportunities.push('Positive market sentiment supports upward momentum');
    }
    if (sentiment.label === 'Slightly Bullish') {
      opportunities.push('Mildly positive market sentiment');
    }
    if (sentiment.label === 'Bearish') {
      threats.push('Negative market sentiment may pressure stock price');
    }
    if (sentiment.label === 'Slightly Bearish') {
      threats.push('Cautious market sentiment');
    }
  }

  // Derive from news
  if (news && news.length > 0) {
    const newsText = news.map((n) => n.title).join(' ').toLowerCase();
    if (newsText.includes('expansion') || newsText.includes('new market')) {
      opportunities.push('Recent expansion or new market entry detected');
    }
    if (newsText.includes('regulation') || newsText.includes('regulatory')) {
      threats.push('Regulatory changes may impact operations');
    }
    if (newsText.includes('competition') || newsText.includes('rival')) {
      threats.push('Intensifying competitive landscape');
    }
    if (newsText.includes('innovation') || newsText.includes('patent') || newsText.includes('technology')) {
      opportunities.push('Innovation and technological advancements noted');
    }
    if (newsText.includes('dividend') || newsText.includes('buyback')) {
      strengths.push('Shareholder return programs (dividends/buybacks)');
    }
  }

  // Derive from competitors
  if (competitors && competitors.length > 0) {
    strengths.push(`Positioned among ${competitors.length} key competitors in the industry`);
  }

  // Fill with contextual defaults if not enough data
  if (strengths.length === 0) {
    if (financialData?.name) {
      strengths.push(`${financialData.name} is an established entity in its sector`);
    } else {
      strengths.push('Company has market presence in its industry');
    }
  }
  if (weaknesses.length === 0) {
    if (financialData && Object.values(financialData).filter(v => v !== null).length < 5) {
      weaknesses.push('Limited financial data available for comprehensive weakness analysis');
    } else {
      weaknesses.push('No significant weaknesses identified from available data');
    }
  }
  if (opportunities.length === 0) {
    if (financialData?.sector) {
      opportunities.push(`Growth potential within the ${financialData.sector} sector`);
    } else {
      opportunities.push('Market growth potential in the industry');
    }
  }
  if (threats.length === 0) {
    if (financialData?.beta > 1.2 && financialData?.beta !== null) {
      threats.push('Above-average market volatility poses risk');
    } else {
      threats.push('General market and economic conditions may impact performance');
    }
  }

  return {
    strengths: strengths.slice(0, 5),
    weaknesses: weaknesses.slice(0, 5),
    opportunities: opportunities.slice(0, 5),
    threats: threats.slice(0, 5),
  };
}