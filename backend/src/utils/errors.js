/**
 * Custom error classes for the investment research system.
 * Each error maps to a specific failure mode in the research pipeline.
 */

export class CompanyNotFoundError extends Error {
  constructor(company) {
    super(`Company "${company}" could not be found. Please check the spelling and try again.`);
    this.name = 'CompanyNotFoundError';
    this.statusCode = 404;
    this.code = 'COMPANY_NOT_FOUND';
  }
}

export class ApiTimeoutError extends Error {
  constructor(service) {
    super(`The ${service} service timed out. Please try again.`);
    this.name = 'ApiTimeoutError';
    this.statusCode = 504;
    this.code = 'API_TIMEOUT';
  }
}

export class RateLimitError extends Error {
  constructor() {
    super('Too many requests. Please wait a moment before trying again.');
    this.name = 'RateLimitError';
    this.statusCode = 429;
    this.code = 'RATE_LIMIT';
  }
}

export class InvalidCompanyError extends Error {
  constructor(company) {
    super(`"${company}" is not a valid company name. Company names should contain only letters, numbers, spaces, and basic punctuation.`);
    this.name = 'InvalidCompanyError';
    this.statusCode = 400;
    this.code = 'INVALID_COMPANY';
  }
}

export class EmptyResponseError extends Error {
  constructor(service) {
    super(`The ${service} returned no data. This may indicate a temporary issue.`);
    this.name = 'EmptyResponseError';
    this.statusCode = 502;
    this.code = 'EMPTY_RESPONSE';
  }
}