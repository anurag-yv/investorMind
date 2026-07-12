import { motion } from 'framer-motion';
import { useTypewriter } from '../hooks/useTypewriter';

const STEPS = [
  { id: 1, label: 'Searching company' },
  { id: 2, label: 'Fetching financials' },
  { id: 3, label: 'Analyzing news' },
  { id: 4, label: 'Reading market sentiment' },
  { id: 5, label: 'Mapping competitors' },
  { id: 6, label: 'Building SWOT' },
  { id: 7, label: 'Scoring investment' },
  { id: 8, label: 'Finalizing report' },
];

export default function PipelineLoader({ currentStep, company }) {
  const headline = useTypewriter(
    `Researching ${company}...`,
    40,
    true
  );

  return (
    <div className="w-full max-w-lg mx-auto py-16 px-4">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-500/15 border border-primary-500/30 mb-5">
          <motion.div
            className="w-6 h-6 border-2 border-primary-400 border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
        </div>
        <h2 className="text-xl font-semibold text-gray-100 mb-2 min-h-[1.75rem]">
          {headline}
          <span className="animate-pulse text-primary-400">|</span>
        </h2>
        <p className="text-sm text-gray-500">
          Multi-step research pipeline in progress
        </p>
      </div>

      <div className="space-y-3">
        {STEPS.map((step) => {
          const done = currentStep > step.id;
          const active = currentStep === step.id;
          const pending = currentStep < step.id;

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: step.id * 0.05 }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300 ${
                active
                  ? 'bg-primary-500/10 border-primary-500/30'
                  : done
                  ? 'bg-emerald-500/5 border-emerald-500/20'
                  : 'bg-white/[0.02] border-white/5'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-medium ${
                  done
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : active
                    ? 'bg-primary-500/20 text-primary-400'
                    : 'bg-white/5 text-gray-600'
                }`}
              >
                {done ? (
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : active ? (
                  <motion.div
                    className="w-2.5 h-2.5 border border-primary-400 border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  />
                ) : (
                  step.id
                )}
              </div>
              <span
                className={`text-sm ${
                  active
                    ? 'text-primary-300 font-medium'
                    : done
                    ? 'text-emerald-400/80'
                    : 'text-gray-600'
                }`}
              >
                {step.label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
