import { researchCompany } from '../services/researchService.js';

/**
 * Handles POST /api/research requests.
 * Validates the company name from the request body and triggers research.
 */
export async function researchController(req, res, next) {
  try {
    const { company } = req.body;

    if (!company || typeof company !== 'string' || company.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_INPUT',
          message: 'Please provide a valid company name.',
        },
      });
    }

    const result = await researchCompany(company.trim());
    res.json(result);
  } catch (error) {
    next(error);
  }
}