import { motion } from 'framer-motion';
import { scoreColor, scoreBg, recommendationColor } from '../utils/formatters';

export default function ScoreGauge({ score, recommendation }) {
  const safeScore = Math.max(0, Math.min(100, score ?? 0));
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (safeScore / 100) * circumference;

  return (
    <div className={`glass-card p-6 flex flex-col items-center ${scoreBg(safeScore)}`}>
      <p className="section-title mb-4">Investment Score</p>

      <div className="relative w-36 h-36 mb-4">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-white/5"
          />
          <motion.circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            className={scoreColor(safeScore)}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className={`text-3xl font-bold ${scoreColor(safeScore)}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {safeScore}
          </motion.span>
          <span className="text-xs text-gray-500">/ 100</span>
        </div>
      </div>

      {recommendation && (
        <span
          className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold border ${recommendationColor(
            recommendation
          )}`}
        >
          {recommendation}
        </span>
      )}
    </div>
  );
}
