import { createContext, useContext, useState, useCallback } from 'react';
import { researchCompany } from '../services/api';
import { addToSearchHistory } from '../utils/storage';

const ResearchContext = createContext(null);

export function ResearchProvider({ children }) {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pipelineStep, setPipelineStep] = useState(0);
  const [companyQuery, setCompanyQuery] = useState('');

  const runResearch = useCallback(async (company) => {
    setLoading(true);
    setError(null);
    setReport(null);
    setCompanyQuery(company);
    setPipelineStep(0);

    // Simulate pipeline progress while the request is in flight
    const steps = [1, 2, 3, 4, 5, 6, 7];
    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < steps.length) {
        setPipelineStep(steps[stepIndex]);
        stepIndex += 1;
      }
    }, 1800);

    try {
      const result = await researchCompany(company);
      clearInterval(interval);
      setPipelineStep(8);

      if (result.success && result.data) {
        setReport(result.data);
        addToSearchHistory(
          result.data.company || company,
          result.data.ticker
        );
      } else {
        setError(result.error?.message || 'Research failed. Please try again.');
      }
    } catch (err) {
      clearInterval(interval);
      const message =
        err.response?.data?.error?.message ||
        err.message ||
        'Something went wrong. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearReport = useCallback(() => {
    setReport(null);
    setError(null);
    setPipelineStep(0);
    setCompanyQuery('');
  }, []);

  return (
    <ResearchContext.Provider
      value={{
        report,
        loading,
        error,
        pipelineStep,
        companyQuery,
        runResearch,
        clearReport,
      }}
    >
      {children}
    </ResearchContext.Provider>
  );
}

export function useResearch() {
  const ctx = useContext(ResearchContext);
  if (!ctx) {
    throw new Error('useResearch must be used within ResearchProvider');
  }
  return ctx;
}
