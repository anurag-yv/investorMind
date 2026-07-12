/**
 * Centralized error handler.
 * Catches all errors thrown in route handlers and returns a consistent JSON response.
 */
export function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || 500;
  const code = err.code || 'INTERNAL_ERROR';
  const message = err.message || 'An unexpected error occurred';

  console.error(`[${code}] ${message}`, err.stack);

  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message,
    },
  });
}