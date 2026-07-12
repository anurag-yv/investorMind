import { createInitialState } from './state.js';
import {
  searchCompany,
  fetchCompanyProfile,
  financialAnalysis,
  newsAnalysis,
  marketSentimentAnalysis,
  swotGeneration,
  investmentScoring,
  finalDecision,
  outputFormatting,
} from './nodes.js';

/**
 * Runs the investment research pipeline sequentially.
 * Each node processes the state and passes it to the next.
 * Errors are caught and stored in the state rather than crashing.
 */
export async function runResearchWorkflow(company) {
  let state = createInitialState(company, null);

  const pipeline = [
    { name: 'searchCompany', fn: searchCompany },
    { name: 'fetchCompanyProfile', fn: fetchCompanyProfile },
    { name: 'financialAnalysis', fn: financialAnalysis },
    { name: 'newsAnalysis', fn: newsAnalysis },
    { name: 'marketSentimentAnalysis', fn: marketSentimentAnalysis },
    { name: 'swotGeneration', fn: swotGeneration },
    { name: 'investmentScoring', fn: investmentScoring },
    { name: 'finalDecision', fn: finalDecision },
    { name: 'outputFormatting', fn: outputFormatting },
  ];

  for (const step of pipeline) {
    try {
      state = await step.fn(state);
    } catch (error) {
      state.errors.push({
        step: step.name,
        message: error.message,
        code: error.code || 'UNKNOWN',
      });

      // If we can't find the company, stop immediately
      if (error.name === 'CompanyNotFoundError') {
        state.status = 'error';
        state.formattedOutput = {
          error: error.message,
          code: error.code,
          status: 'error',
        };
        return state;
      }

      // For other errors, continue with partial data
      state.status = 'partial';
    }
  }

  return state;
}