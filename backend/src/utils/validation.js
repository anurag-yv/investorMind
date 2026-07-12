import { z } from 'zod';
import { InvalidCompanyError } from './errors.js';

export const researchQuerySchema = z.object({
  company: z
    .string()
    .min(1, 'Company name is required')
    .max(100, 'Company name is too long')
    .regex(
      /^[a-zA-Z0-9\s\-.'()&,]+$/,
      'Company name contains invalid characters'
    ),
});

export const companyNameSchema = z
  .string()
  .min(1, 'Company name is required')
  .max(100, 'Company name is too long');

export function validateCompanyName(company) {
  const result = companyNameSchema.safeParse(company);
  if (!result.success) {
    throw new InvalidCompanyError(company);
  }
  return result.data.trim();
}