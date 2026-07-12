import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import { getSearchHistory, clearSearchHistory } from '../utils/storage';

const EXAMPLES = [
  { name: 'Apple', ticker: 'AAPL' },
  { name: 'Tesla', ticker: 'TSLA' },
  { name: 'Microsoft', ticker: 'MSFT' },
  { name: 'NVIDIA', ticker: 'NVDA' },
  { name: 'Amazon', ticker: 'AMZN' },
  { name: 'Google', ticker: 'GOOGL' },
];

const FEATURES = [
  {
    title: 'Multi-source research',
    body: 'Pulls financials, news, and market context into one coherent brief.',
  },
  {
    title: 'Transparent scoring',
    body: 'Investment score with clear drivers — not a black-box rating.',
  },
  {
    title: 'SWOT + recommendation',
    body: 'Structured strengths, risks, and a clear Invest / Hold / Pass call.',
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(getSearchHistory());
  }, []);

  const handleSearch = (company) => {
    navigate(`/report?q=${encodeURIComponent(company)}`);
  };

  const handleClearHistory = () => {
    clearSearchHistory();
    setHistory([]);
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary-600/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-indigo-500/5 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 pt-20 sm:pt-28 pb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary-500/20 bg-primary-500/10 text-primary-300 text-xs font-medium mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
                Investment Research Agent
              </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white mb-5 leading-[1.1]">
              Research any company
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-indigo-300">
                in minutes, not hours
              </span>
            </h1>

            <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              InvestorMind runs a multi-step research pipeline — financials, news,
              sentiment, SWOT, and a scored recommendation — so you can decide faster.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="max-w-xl mx-auto"
          >
            <SearchBar onSearch={handleSearch} />
          </motion.div>

          {/* Example companies */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-2"
          >
            <span className="text-xs text-gray-600 mr-1">Try:</span>
            {EXAMPLES.map((ex) => (
              <button
                key={ex.ticker}
                type="button"
                onClick={() => handleSearch(ex.name)}
                className="text-xs px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-gray-400 hover:text-gray-200 hover:border-white/20 transition-colors"
              >
                {ex.name}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Recent searches */}
      {history.length > 0 && (
        <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-12">
          <div className="flex items-center justify-between mb-3">
            <p className="section-title mb-0">Recent searches</p>
            <button
              type="button"
              onClick={handleClearHistory}
              className="text-xs text-gray-600 hover:text-gray-400 transition-colors"
            >
              Clear
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {history.map((item) => (
              <button
                key={`${item.company}-${item.timestamp}`}
                type="button"
                onClick={() => handleSearch(item.company)}
                className="glass px-3 py-2 rounded-xl text-sm text-gray-300 hover:text-white transition-colors"
              >
                {item.company}
                {item.ticker && (
                  <span className="text-gray-600 ml-1.5 font-mono text-xs">
                    {item.ticker}
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-24">
        <div className="grid sm:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              className="glass-card p-6"
            >
              <div className="w-8 h-8 rounded-lg bg-primary-500/15 border border-primary-500/25 flex items-center justify-center text-primary-400 text-sm font-semibold mb-4">
                {i + 1}
              </div>
              <h3 className="text-gray-100 font-medium mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/5 py-8 text-center">
        <p className="text-xs text-gray-600">
          InvestorMind · Research only · Not financial advice
        </p>
      </footer>
    </div>
  );
}
