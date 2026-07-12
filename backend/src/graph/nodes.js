import { searchWeb } from '../tools/searchTool.js';
import { getFinancialData, searchTicker } from '../tools/financeTool.js';
import { getNews } from '../tools/newsTool.js';
import { analyzeSentiment } from '../tools/sentimentTool.js';
import { generateSwot } from '../tools/swotTool.js';
import { calculateScore } from '../tools/scoringTool.js';
import { CompanyNotFoundError } from '../utils/errors.js';

/**
 * Searches for the company ticker symbol.
 * Converts a company name like "Apple" to "AAPL".
 */
export async function searchCompany(state) {
  const ticker = await searchTicker(state.company);
  return { ...state, ticker, status: 'searching' };
}

/**
 * Fetches the company profile and basic information.
 */
export async function fetchCompanyProfile(state) {
  const financialData = await getFinancialData(state.ticker);
  return {
    ...state,
    companyProfile: {
      name: financialData.name,
      ticker: financialData.ticker,
      sector: financialData.sector,
      industry: financialData.industry,
      currentPrice: financialData.currentPrice,
      currency: financialData.currency,
    },
    financialData,
    status: 'fetching_financials',
  };
}

/**
 * Fetches financial metrics and market data.
 */
export async function financialAnalysis(state) {
  // Financial data already fetched in company profile
  return {
    ...state,
    status: 'analyzing_news',
  };
}

/**
 * Fetches and analyzes latest news about the company.
 */
export async function newsAnalysis(state) {
  const news = await getNews(state.company, state.ticker);
  return {
    ...state,
    news,
    status: 'analyzing_sentiment',
  };
}

/**
 * Analyzes market sentiment from news and web data.
 */
export async function marketSentimentAnalysis(state) {
  const searchResults = await searchWeb(`${state.company} ${state.ticker} stock market analysis`);
  const sentiment = analyzeSentiment(state.news, searchResults);
  return {
    ...state,
    marketSentiment: sentiment,
    competitors: searchResults.results.slice(0, 5),
    status: 'generating_swot',
  };
}

/**
 * Generates SWOT analysis from collected data.
 */
export async function swotGeneration(state) {
  const swot = generateSwot(
    state.financialData,
    state.marketSentiment,
    state.news,
    state.competitors
  );
  return {
    ...state,
    swot,
    status: 'scoring',
  };
}

/**
 * Calculates the investment score and recommendation.
 */
export async function investmentScoring(state) {
  const score = calculateScore(
    state.financialData,
    state.marketSentiment,
    state.swot
  );
  return {
    ...state,
    investmentScore: score,
    status: 'reasoning',
  };
}

/**
 * Generates reasoning for the final decision.
 */
export async function finalDecision(state) {
  // Build a comprehensive data package for reasoning
  const dataPackage = {
    company: state.company,
    ticker: state.ticker,
    profile: state.companyProfile,
    financials: state.financialData,
    sentiment: state.marketSentiment,
    swot: state.swot,
    score: state.investmentScore,
  };

  return {
    ...state,
    reasoning: dataPackage,
    status: 'formatting',
  };
}

/**
 * Formats the final output for the API response.
 */
export async function outputFormatting(state) {
  const output = {
    company: state.company,
    ticker: state.ticker,
    profile: state.companyProfile,
    financialData: state.financialData,
    news: state.news,
    marketSentiment: state.marketSentiment,
    competitors: state.competitors,
    swot: state.swot,
    investmentScore: state.investmentScore,
    reasoning: state.reasoning,
    status: 'complete',
  };


  return {
    ...state,
    formattedOutput: output,
    status: 'complete',
  };
}