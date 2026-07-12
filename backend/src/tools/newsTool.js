import axios from 'axios';
import config from '../config/index.js';
import { ApiTimeoutError, EmptyResponseError } from '../utils/errors.js';

/**
 * Fetches latest news articles about a company using Tavily search API.
 * Returns structured news items with title, source, date, and summary.
 */
export async function getNews(companyName, ticker) {
  // Check if Tavily API key is configured
  if (!config.tavily.apiKey || config.tavily.apiKey === 'your-tavily-api-key') {
    throw new EmptyResponseError(
      'Tavily API key not configured. Set TAVILY_API_KEY in .env file. Get a free key at https://tavily.com'
    );
  }

  try {
    const query = `${companyName} ${ticker} stock news`;
    const response = await axios.post(
      'https://api.tavily.com/search',
      {
        api_key: config.tavily.apiKey,
        query,
        search_depth: 'advanced',
        max_results: 8,
        include_answer: false,
        include_raw_content: false,
        topic: 'news',
      },
      { timeout: 15000 }
    );

    if (!response.data?.results?.length) {
      throw new EmptyResponseError('news search');
    }

    return response.data.results.map((article) => ({
      title: article.title,
      url: article.url,
      content: article.content,
      publishedDate: article.published_date || null,
      source: extractDomain(article.url),
      relevanceScore: article.score || 0,
    }));
  } catch (error) {
    if (error instanceof EmptyResponseError) throw error;
    if (error.code === 'ECONNABORTED') {
      throw new ApiTimeoutError('news search');
    }
    throw error;
  }
}

function extractDomain(url) {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return 'unknown';
  }
}