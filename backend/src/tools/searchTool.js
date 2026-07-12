import axios from 'axios';
import config from '../config/index.js';
import { ApiTimeoutError, EmptyResponseError } from '../utils/errors.js';

/**
 * Searches the web for information about a company using Tavily API.
 * Used to gather general context, recent developments, and market sentiment.
 */
export async function searchWeb(query) {
  // Check if Tavily API key is configured
  if (!config.tavily.apiKey || config.tavily.apiKey === 'your-tavily-api-key') {
    throw new EmptyResponseError(
      'Tavily API key not configured. Set TAVILY_API_KEY in .env file. Get a free key at https://tavily.com'
    );
  }

  try {
    const response = await axios.post(
      'https://api.tavily.com/search',
      {
        api_key: config.tavily.apiKey,
        query,
        search_depth: 'advanced',
        max_results: 10,
        include_answer: true,
        include_raw_content: true,
      },
      { timeout: 15000 }
    );

    if (!response.data || !response.data.results) {
      throw new EmptyResponseError('web search');
    }

    return {
      summary: response.data.answer || '',
      results: response.data.results.map((r) => ({
        title: r.title,
        url: r.url,
        content: r.content,
        score: r.score,
      })),
    };
  } catch (error) {
    if (error.response?.status === 429) {
      throw new EmptyResponseError('web search (rate limited)');
    }
    if (error.code === 'ECONNABORTED') {
      throw new ApiTimeoutError('web search');
    }
    throw error;
  }
}