import rateLimit from 'express-rate-limit';
import { Request, Response, NextFunction } from 'express';

// Skip rate limiting during performance tests
const skipRateLimit = (req: Request): boolean => {
  // Skip if NODE_ENV is test or if performance test header is present
  return (
    process.env.NODE_ENV === 'test' ||
    process.env.DISABLE_RATE_LIMIT === 'true' ||
    req.headers['x-performance-test'] === 'true'
  );
};

// Create rate limiter instances
const generalRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 login attempts per windowMs
  message: 'Too many login attempts, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

// Middleware that conditionally applies rate limiting
export const rateLimiter = (req: Request, res: Response, next: NextFunction) => {
  if (skipRateLimit(req)) {
    return next();
  }
  return generalRateLimit(req, res, next);
};

export const authRateLimiter = (req: Request, res: Response, next: NextFunction) => {
  if (skipRateLimit(req)) {
    return next();
  }
  return authRateLimit(req, res, next);
};

