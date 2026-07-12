import { runResearchWorkflow } from '../graph/workflow.js';
import { validateCompanyName } from '../utils/validation.js';
import { CompanyNotFoundError } from '../utils/errors.js';

/**
 * Runs the full investment research lifecycle for a given company.
 * Validates input, executes the LangGraph workflow, and returns results.
 */
export async function researchCompany(company) {
  const sanitizedCompany = validateCompanyName(company);
  const result = await runResearchWorkflow(sanitizedCompany);

  if (result.status === 'error') {
    throw new CompanyNotFoundError(company);
  }

  return {
    success: true,
    data: result.formattedOutput,
    errors: result.errors.length > 0 ? result.errors : undefined,
  };
}