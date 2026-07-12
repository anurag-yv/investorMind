import { motion } from 'framer-motion';

function sentimentStyle(label) {
  if (label === 'Bullish') return 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30';
  if (label === 'Slightly Bullish') return 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20';
  if (label === 'Bearish') return 'text-rose-400 bg-rose-500/15 border-rose-500/30';
  if (label === 'Slightly Bearish') return 'text-rose-300 bg-rose-500/10 border-rose-500/20';
  return 'text-gray-300 bg-white/5 border-white/10';
}

export default function SentimentCard({ sentiment }) {
  if (!sentiment) return null;

  // Map score (-100 to 100) to bar width (0 to 100%)
  const barPercent = Math.max(0, Math.min(100, (sentiment.score + 100) / 2));

  return (
    <div className="glass-card p-5">
      <p className="section-title">Market Sentiment</p>

      <div className="flex items-center justify-between mb-4">
        <span
          className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold border ${sentimentStyle(
            sentiment.label
          )}`}
        >
          {sentiment.label}
        </span>
        <span className="font-mono text-sm text-gray-400">
          Score {sentiment.score > 0 ? '+' : ''}
          {sentiment.score}
        </span>
      </div>

      <div className="h-2 rounded-full bg-white/5 overflow-hidden mb-4">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400"
          initial={{ width: 0 }}
          animate={{ width: `${barPercent}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div>
          <p className="text-lg font-semibold text-emerald-400 font-mono">
            {sentiment.bullishSignals}
          </p>
          <p className="text-xs text-gray-500">Bullish</p>
        </div>
        <div>
          <p className="text-lg font-semibold text-rose-400 font-mono">
            {sentiment.bearishSignals}
          </p>
          <p className="text-xs text-gray-500">Bearish</p>
        </div>
        <div>
          <p className="text-lg font-semibold text-gray-300 font-mono">
            {sentiment.totalArticles}
          </p>
          <p className="text-xs text-gray-500">Articles</p>
        </div>
      </div>
    </div>
  );
}
