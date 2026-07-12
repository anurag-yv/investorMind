import { useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useResearch } from '../context/ResearchContext';
import PipelineLoader from '../components/PipelineLoader';
import ScoreGauge from '../components/ScoreGauge';
import MetricsGrid from '../components/MetricsGrid';
import SwotGrid from '../components/SwotGrid';
import NewsList from '../components/NewsList';
import SentimentCard from '../components/SentimentCard';
import FinancialChart from '../components/FinancialChart';
import ReasoningBlock from '../components/ReasoningBlock';
import SourcesList from '../components/SourcesList';
import ReportActions from '../components/ReportActions';
import { formatCurrency } from '../utils/formatters';

export default function ReportPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const query = params.get('q') || '';
  const { report, loading, error, pipelineStep, runResearch, clearReport } =
    useResearch();

  useEffect(() => {
    if (!query) {
      navigate('/');
      return;
    }
    runResearch(query);
    return () => clearReport();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  if (loading) {
    return (
      <div className="min-h-screen pt-16">
        <PipelineLoader currentStep={pipelineStep} company={query} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center px-4">
        <div className="glass-card p-8 max-w-md w-full text-center">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-gray-100 mb-2">Research failed</h2>
          <p className="text-sm text-gray-400 mb-6">{error}</p>
          <div className="flex gap-3 justify-center">
            <button type="button" onClick={() => runResearch(query)} className="btn-primary text-sm">
              Retry
            </button>
            <Link to="/" className="btn-ghost text-sm">
              Back home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <p className="text-gray-500 text-sm">No report data.</p>
      </div>
    );
  }

  const profile = report.profile;
  const score = report.investmentScore;

  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                {profile?.name || report.company}
              </h1>
              {report.ticker && (
                <span className="font-mono text-sm text-primary-400 bg-primary-500/10 border border-primary-500/20 px-2.5 py-0.5 rounded-lg">
                  {report.ticker}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
              {profile?.sector ? (
                <span>{profile.sector}</span>
              ) : (
                <span>Market overview</span>
              )}
              {profile?.industry && (
                <>
                  <span className="text-gray-700">·</span>
                  <span>{profile.industry}</span>
                </>
              )}
              {profile?.currentPrice != null ? (
                <>
                  <span className="text-gray-700">·</span>
                  <span className="font-mono text-gray-300">
                    {formatCurrency(profile.currentPrice, profile.currency)}
                  </span>
                </>
              ) : (
                <>
                  <span className="text-gray-700">·</span>
                  <span className="font-mono text-gray-300">Price —</span>
                </>
              )}
            </div>
          </div>
          <ReportActions report={report} />
        </motion.div>

        {/* Top row: score + sentiment + chart */}
        <div className="grid lg:grid-cols-3 gap-4 mb-8">
          <ScoreGauge
            score={score?.score}
            recommendation={score?.recommendation}
          />
          <SentimentCard sentiment={report.marketSentiment} />
          <FinancialChart data={report.financialData} />
        </div>

        {/* Metrics */}
        <div className="mb-8">
          <MetricsGrid data={report.financialData} />
        </div>

        {/* SWOT */}
        <div className="mb-8">
          <SwotGrid swot={report.swot} />
        </div>

        {/* Reasoning */}
        <div className="mb-8">
          <ReasoningBlock report={report} />
        </div>

        {/* News + Sources */}
        <div className="grid lg:grid-cols-2 gap-8">
          <NewsList news={report.news} />
          <SourcesList news={report.news} competitors={report.competitors} />
        </div>

        {/* Pros / Cons from SWOT for quick scan */}
        {report.swot && (
          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            <div className="glass-card p-5">
              <p className="section-title text-emerald-400/80">Pros</p>
              <ul className="space-y-2">
                {(report.swot.strengths || []).map((s, i) => (
                  <li key={i} className="text-sm text-gray-300 flex gap-2">
                    <span className="text-emerald-500">+</span>
                    {s}
                  </li>
                ))}
                {(report.swot.opportunities || []).slice(0, 2).map((s, i) => (
                  <li key={`o-${i}`} className="text-sm text-gray-300 flex gap-2">
                    <span className="text-emerald-500">+</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-5">
              <p className="section-title text-rose-400/80">Cons</p>
              <ul className="space-y-2">
                {(report.swot.weaknesses || []).map((s, i) => (
                  <li key={i} className="text-sm text-gray-300 flex gap-2">
                    <span className="text-rose-500">−</span>
                    {s}
                  </li>
                ))}
                {(report.swot.threats || []).map((s, i) => (
                  <li key={`t-${i}`} className="text-sm text-gray-300 flex gap-2">
                    <span className="text-rose-500">−</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <p className="text-center text-xs text-gray-600 mt-12">
          Not financial advice. Data may be delayed or incomplete.
        </p>
      </div>
    </div>
  );
}
