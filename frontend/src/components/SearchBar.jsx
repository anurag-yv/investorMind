import { useState } from 'react';
import { motion } from 'framer-motion';

export default function SearchBar({ onSearch, loading, initialValue = '' }) {
  const [query, setQuery] = useState(initialValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed || loading) return;
    onSearch(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a company — Apple, Tesla, Microsoft..."
            className="input-field pl-12 pr-4 text-base"
            disabled={loading}
            autoFocus
          />
        </div>
        <motion.button
          type="submit"
          disabled={loading || !query.trim()}
          className="btn-primary shrink-0 px-5 sm:px-8"
          whileTap={{ scale: 0.97 }}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span className="hidden sm:inline">Researching</span>
            </span>
          ) : (
            'Research'
          )}
        </motion.button>
      </div>
    </form>
  );
}
