/**
 * Defines the state structure for the LangGraph investment research workflow.
 * Each field is populated by a specific node in the graph pipeline.
 */
export const ResearchState = {
  input: {
    company: null,
    ticker: null,
  },
  companyProfile: null,
  financialData: null,
  news: null,
  marketSentiment: null,
  competitors: null,
  swot: null,
  investmentScore: null,
  reasoning: null,
  formattedOutput: null,
  errors: [],
  status: 'idle',
};

export function createInitialState(company, ticker) {
  return {
    company,
    ticker,
    companyProfile: null,
    financialData: null,
    news: null,
    marketSentiment: null,
    competitors: null,
    swot: null,
    investmentScore: null,
    reasoning: null,
    formattedOutput: null,
    errors: [],
    status: 'searching',
  };
}