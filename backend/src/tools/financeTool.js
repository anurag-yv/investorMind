import axios from 'axios';
import config from '../config/index.js';
import { CompanyNotFoundError, ApiTimeoutError, EmptyResponseError } from '../utils/errors.js';

/**
 * Fetches financial data for a company.
 * Uses Yahoo Finance chart endpoint (v8) as primary — it's reliable and needs no API key.
 * Falls back to Alpha Vantage when available, then Yahoo quoteSummary.
 */

/**
 * Fetch financial data from Yahoo Finance chart endpoint (most reliable).
 * Returns current price, currency, and company name.
 */
async function getChartData(ticker) {
  try {
    const response = await axios.get(
      `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}`,
      {
        params: { interval: '1d', range: '1d' },
        timeout: 10000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          'Accept': 'application/json',
        },
      }
    );

    const result = response.data?.chart?.result?.[0];
    const meta = result?.meta;
    if (!meta) return null;

    return {
      name: meta.longName || meta.shortName || meta.symbol || ticker,
      ticker: (meta.symbol || ticker).toUpperCase(),
      currentPrice: meta.regularMarketPrice ?? null,
      previousClose: meta.chartPreviousClose ?? null,
      dayHigh: meta.regularMarketDayHigh ?? null,
      dayLow: meta.regularMarketDayLow ?? null,
      volume: meta.regularMarketVolume ?? null,
      currency: meta.currency || 'USD',
      fiftyTwoWeekHigh: meta.fiftyTwoWeekHigh ?? null,
      fiftyTwoWeekLow: meta.fiftyTwoWeekLow ?? null,
      exchangeName: meta.exchangeName || null,
      instrumentType: meta.instrumentType || null,
      _source: 'chart',
    };
  } catch (error) {
    return null;
  }
}

/**
 * Fetch financial data using Yahoo Finance quoteSummary API.
 * Sometimes returns 401 but can work intermittently.
 */
async function getYahooFinanceData(ticker) {
  try {
    const response = await axios.get(
      `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${ticker}`,
      {
        params: {
          modules: 'summaryDetail,financialData,defaultKeyStatistics,price',
        },
        timeout: 10000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          'Accept': 'application/json',
        },
      }
    );

    const quote = response.data?.quoteSummary?.result?.[0];
    if (!quote) {
      return null;
    }

    const price = quote.price;
    const summary = quote.summaryDetail;
    const financial = quote.financialData;
    const stats = quote.defaultKeyStatistics;

    const quotePrice = price?.regularMarketPrice?.raw ?? price?.postMarketPrice?.raw ?? null;

    return {
      name: price?.longName || price?.shortName || ticker,
      ticker: price?.symbol || ticker,
      currentPrice: quotePrice,
      currency: price?.currency || 'USD',
      marketCap: stats?.marketCap?.raw || null,
      peRatio: summary?.trailingPE?.raw || null,
      forwardPe: summary?.forwardPE?.raw || null,
      eps: stats?.trailingEps?.raw || null,
      dividendYield: summary?.dividendYield?.raw || null,
      revenue: financial?.totalRevenue?.raw || null,
      revenueGrowth: financial?.revenueGrowth?.raw || null,
      grossMargins: financial?.grossMargins?.raw || null,
      operatingMargins: financial?.operatingMargins?.raw || null,
      profitMargins: financial?.profitMargins?.raw || null,
      debtToEquity: financial?.debtToEquity?.raw || null,
      freeCashflow: financial?.freeCashflow?.raw || null,
      returnOnEquity: financial?.returnOnEquity?.raw || null,
      fiftyTwoWeekHigh: summary?.fiftyTwoWeekHigh?.raw || null,
      fiftyTwoWeekLow: summary?.fiftyTwoWeekLow?.raw || null,
      averageVolume: summary?.averageVolume?.raw || null,
      beta: summary?.beta?.raw || null,
      sector: price?.sector || null,
      industry: price?.industry || null,
      _source: 'yahoo',
    };
  } catch (error) {
    return null;
  }
}

/**
 * Fetch financial data using Alpha Vantage API.
 * Free tier limited to 25 requests/day; can hit rate limits quickly.
 */
async function getAlphaVantageData(ticker) {
  if (!config.alphaVantage.apiKey || config.alphaVantage.apiKey === 'your-alpha-vantage-api-key') {
    return null;
  }

  try {
    const overviewResponse = await axios.get(
      'https://www.alphavantage.co/query',
      {
        params: {
          function: 'OVERVIEW',
          symbol: ticker,
          apikey: config.alphaVantage.apiKey,
        },
        timeout: 15000,
      }
    );

    const overview = overviewResponse.data;
    if (!overview || overview.Note || overview.Information || !overview.Symbol) {
      return null;
    }

    const quoteResponse = await axios.get(
      'https://www.alphavantage.co/query',
      {
        params: {
          function: 'GLOBAL_QUOTE',
          symbol: ticker,
          apikey: config.alphaVantage.apiKey,
        },
        timeout: 15000,
      }
    );

    const quote = quoteResponse.data?.['Global Quote'] || {};

    const parseNum = (val) => {
      if (val === undefined || val === null || val === 'None' || val === '') return null;
      const num = parseFloat(String(val).replace(/[$,]/g, ''));
      return isNaN(num) ? null : num;
    };

    const currentPrice = parseNum(quote['05. price']);

    return {
      name: overview.Name || ticker,
      ticker: overview.Symbol || ticker,
      currentPrice,
      currency: overview.Currency || 'USD',
      marketCap: parseNum(overview.MarketCapitalization),
      peRatio: parseNum(overview.TrailingPE),
      forwardPe: parseNum(overview.ForwardPE),
      eps: parseNum(overview.EPS),
      dividendYield: parseNum(overview.DividendYield),
      revenue: parseNum(overview.RevenueTTM),
      revenueGrowth: parseNum(overview.RevenueGrowth),
      grossMargins: parseNum(overview.GrossProfitTTM) && parseNum(overview.RevenueTTM)
        ? parseNum(overview.GrossProfitTTM) / parseNum(overview.RevenueTTM)
        : null,
      operatingMargins: parseNum(overview.OperatingMarginTTM),
      profitMargins: parseNum(overview.ProfitMargin),
      debtToEquity: parseNum(overview.DebtToEquityRatio),
      freeCashflow: parseNum(overview.FreeCashFlowPerShare) && parseNum(overview.SharesOutstanding)
        ? parseNum(overview.FreeCashFlowPerShare) * parseNum(overview.SharesOutstanding)
        : null,
      returnOnEquity: parseNum(overview.ReturnOnEquityTTM),
      fiftyTwoWeekHigh: parseNum(overview['52WeekHigh']),
      fiftyTwoWeekLow: parseNum(overview['52WeekLow']),
      averageVolume: parseNum(overview.AverageVolume),
      beta: parseNum(overview.Beta),
      sector: overview.Sector || null,
      industry: overview.Industry || null,
      _source: 'alphavantage',
    };
  } catch (error) {
    return null;
  }
}

/**
 * Core data fetcher: tries all three data sources in parallel.
 * - Yahoo chart (most reliable, no API key)
 * - Alpha Vantage (rich data, rate limited)
 * - Yahoo quoteSummary (rich data, occasionally 401)
 */
export async function getFinancialData(ticker) {
  // Try all three sources in parallel — first one to return wins
  const sources = [
    getChartData(ticker),
    getAlphaVantageData(ticker),
    getYahooFinanceData(ticker),
  ];

  const results = await Promise.allSettled(sources);
  for (const result of results) {
    if (result.status === 'fulfilled' && result.value) {
      return result.value;
    }
  }

  // Final fallback: try chart data one more time with a delay
  await sleep(1500);
  const chartRetry = await getChartData(ticker);
  if (chartRetry) return chartRetry;

  throw new CompanyNotFoundError(ticker);
}

/**
 * Sleep utility.
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Searches for a company ticker symbol by name using Yahoo Finance search.
 */
export async function searchTicker(companyName) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await axios.get(
        `https://query1.finance.yahoo.com/v1/finance/search`,
        {
          params: { q: companyName, quotesCount: 5 },
          timeout: 10000,
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          },
        }
      );

      const quotes = response.data?.quotes;
      if (quotes && quotes.length > 0) {
        const equity = quotes.find((q) => q.quoteType === 'EQUITY');
        if (equity) return equity.symbol;
        return quotes[0].symbol;
      }
    } catch (error) {
      if (attempt < 3) {
        const delay = Math.pow(2, attempt) * 500;
        await sleep(delay);
        continue;
      }
    }

    if (attempt === 3 || attempt === 1) {
      if (config.alphaVantage.apiKey && config.alphaVantage.apiKey !== 'your-alpha-vantage-api-key') {
        try {
          const response = await axios.get(
            'https://www.alphavantage.co/query',
            {
              params: {
                function: 'SYMBOL_SEARCH',
                keywords: companyName,
                apikey: config.alphaVantage.apiKey,
              },
              timeout: 10000,
            }
          );

          const matches = response.data?.bestMatches;
          if (matches && matches.length > 0) {
            const usMatch = matches.find((m) => m['4. region'] === 'United States');
            if (usMatch) return usMatch['1. symbol'];
            return matches[0]['1. symbol'];
          }
        } catch {
          // fall through
        }
      }
    }
  }

  throw new CompanyNotFoundError(companyName);
}