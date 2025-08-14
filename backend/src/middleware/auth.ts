// Authentication Middleware
// This middleware protects routes by verifying JWT tokens and extracting user information

import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../config/jwt';
import { JWTPayload, AuthenticatedRequest } from '../types/auth';
import { AuthenticationError, AuthorizationError } from '../types/error';

/**
 * Extract JWT token from request headers
 * Supports multiple token formats:
 * - Authorization: Bearer <token>
 * - Authorization: <token>
 * - x-access-token: <token>
 */
const extractToken = (req: Request): string | null => {
  // Check Authorization header (Bearer token)
  const authHeader = req.headers.authorization;
  if (authHeader) {
    if (authHeader.startsWith('Bearer ')) {
      return authHeader.substring(7); // Remove 'Bearer ' prefix
    }
    return authHeader; // Token without Bearer prefix
  }

  // Check custom header
  const customToken = req.headers['x-access-token'] as string;
  if (customToken) {
    return customToken;
  }

  // Check query parameter (for testing purposes)
  const queryToken = req.query.token as string;
  if (queryToken) {
    return queryToken;
  }

  return null;
};

/**
 * Authentication middleware
 * Verifies JWT token and adds user information to request
 */
export const authenticateToken = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    // Extract token from request
    const token = extractToken(req);
    
    if (!token) { 
      throw new AuthenticationError('Access token is required');
    }

    // Verify token
    const payload = verifyToken(token);
    
    // Add user information to request
    req.user = payload;
    
   return next();
  } catch (error) {
    console.error('Authentication error:', error);
    
    if (error instanceof AuthenticationError) {
      return res.status(401).json({
        success: false,
        error: error.message,
        code: 'UNAUTHORIZED'
      });
    }
    
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired token',
      code: 'UNAUTHORIZED'
    });
  }
};

/**
 * Role-based authorization middleware
 * Checks if user has required role(s)
 */
export const requireRole = (allowedRoles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      // Ensure user is authenticated
      if (!req.user) {
        throw new AuthenticationError('Authentication required');
      }

      // Check if user has required role
      if (!allowedRoles.includes(req.user.role)) {
        throw new AuthorizationError(`Access denied. Required role: ${allowedRoles.join(' or ')}`);
      }

      return next();
    } catch (error) {
      console.error('Authorization error:', error);
      
      if (error instanceof AuthenticationError) {
        return res.status(401).json({
          success: false,
          error: error.message,
          code: 'UNAUTHORIZED'
        });
      }
      
      if (error instanceof AuthorizationError) {
        return res.status(403).json({
          success: false,
          error: error.message,
          code: 'FORBIDDEN'
        });
      }
      
      return res.status(500).json({
        success: false,
        error: 'Authorization check failed',
        code: 'INTERNAL_ERROR'
      });
    }
  };
};

/**
 * Specific role middleware functions
 */
export const requireWorker = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    // Ensure user is authenticated
    if (!req.user) {
      throw new AuthenticationError('Authentication required');
    }

    // Check if user has required role
    if (!['worker', 'admin'].includes(req.user.role)) {
      throw new AuthorizationError('Access denied. Worker or admin role required.');
    }

   return next();
  } catch (error) {
    console.error('Worker authorization error:', error);
    
    if (error instanceof AuthenticationError) {
      return res.status(401).json({
        success: false,
        error: error.message,
        code: 'UNAUTHORIZED'
      });
    }
    
    if (error instanceof AuthorizationError) {
      return res.status(403).json({
        success: false,
        error: error.message,
        code: 'FORBIDDEN'
      });
    }
    
    return res.status(500).json({
      success: false,
      error: 'Authorization check failed',
      code: 'INTERNAL_ERROR'
    });
  }
};

export const requireCustomer = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    // Ensure user is authenticated
    if (!req.user) {
      throw new AuthenticationError('Authentication required');
    }

    // Check if user has required role
    if (!['customer', 'admin'].includes(req.user.role)) {
      throw new AuthorizationError('Access denied. Customer or admin role required.');
    }

   return next();
  } catch (error) {
    console.error('Customer authorization error:', error);
    
    if (error instanceof AuthenticationError) {
      return res.status(401).json({
        success: false,
        error: error.message,
        code: 'UNAUTHORIZED'
      });
    }
    
    if (error instanceof AuthorizationError) {
      return res.status(403).json({
        success: false,
        error: error.message,
        code: 'FORBIDDEN'
      });
    }
    
    return res.status(500).json({
      success: false,
      error: 'Authorization check failed',
      code: 'INTERNAL_ERROR'
    });
  }
};

export const requireAdmin = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    // Ensure user is authenticated
    if (!req.user) {
      throw new AuthenticationError('Authentication required');
    }

    // Check if user has required role
    if (req.user.role !== 'admin') {
      throw new AuthorizationError('Access denied. Admin role required.');
    }

   return next();
  } catch (error) {
    console.error('Admin authorization error:', error);
    
    if (error instanceof AuthenticationError) {
      return res.status(401).json({
        success: false,
        error: error.message,
        code: 'UNAUTHORIZED'
      });
    }
    
    if (error instanceof AuthorizationError) {
      return res.status(403).json({
        success: false,
        error: error.message,
        code: 'FORBIDDEN'
      });
    }
    
    return res.status(500).json({
      success: false,
      error: 'Authorization check failed',
      code: 'INTERNAL_ERROR'
    });
  }
};

/**
 * Optional authentication middleware
 * Adds user information if token is present, but doesn't require it
 */
export const optionalAuth = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const token = extractToken(req);
    
    if (token) {
      try {
        const payload = verifyToken(token);
        req.user = payload;
      } catch (error) {
        // Token is invalid, but we don't fail the request
        console.warn('Invalid token in optional auth:', error);
      }
    }
    
    next();
  } catch (error) {
    // Continue without authentication
    next();
  }
};

/**
 * Rate limiting middleware (basic implementation)
 * In production, use a proper rate limiting library like express-rate-limit
 */
export const basicRateLimit = (maxRequests: number = 100, windowMs: number = 15 * 60 * 1000) => {
  const requests = new Map<string, { count: number; resetTime: number }>();
  
  return (req: Request, res: Response, next: NextFunction) => {
    const clientId = req.ip || 'unknown';
    const now = Date.now();
    
    // Get or create client record
    let clientRecord = requests.get(clientId);
    if (!clientRecord || now > clientRecord.resetTime) {
      clientRecord = { count: 0, resetTime: now + windowMs };
    }
    
    // Check rate limit
    if (clientRecord.count >= maxRequests) {
      return res.status(429).json({
        success: false,
        error: 'Too many requests. Please try again later.',
        code: 'RATE_LIMIT_EXCEEDED'
      });
    }
    
    // Increment counter
    clientRecord.count++;
    requests.set(clientId, clientRecord);
    
   return next();
  };
};

/**
 * Logging middleware for authentication
 * Logs authentication attempts and failures
 */
export const authLogging = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const startTime = Date.now();
  
  // Log request start
  console.log(`🔐 [AUTH] ${req.method} ${req.path} - ${req.ip}`);
  
  // Override res.end to log response
  const originalEnd = res.end;
  res.end = function(chunk?: any, encoding?: any) {
    const duration = Date.now() - startTime;
    const status = res.statusCode;
    const user = req.user ? `${req.user.email} (${req.user.role})` : 'unauthenticated';
    
    console.log(`🔐 [AUTH] ${req.method} ${req.path} - ${status} - ${user} - ${duration}ms`);
    
    // Return the result to fix the TypeScript error
    return originalEnd.call(this, chunk, encoding);
  };
  
 return next();
};

/**
 * Token refresh middleware
 * Automatically refreshes expired tokens
 */
export const autoRefreshToken = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const token = extractToken(req);
    
    if (token) {
      // Check if token is about to expire (within 5 minutes)
      const payload = verifyToken(token);
      const now = Math.floor(Date.now() / 1000);
      const expiresIn = payload.exp || 0;
      
      if (expiresIn - now < 300) { // 5 minutes
        // Add header to indicate token should be refreshed
        res.setHeader('X-Token-Refresh', 'true');
      }
    }
    
    next();
  } catch (error) {
    // Continue without auto-refresh
    next();
  }
};

/**
 * Combined authentication middleware
 * Applies multiple authentication checks in sequence
 */
export const fullAuth = [
  authenticateToken,
  authLogging,
  autoRefreshToken
];

/**
 * Combined authentication with role requirement
 */
export const authWithRole = (allowedRoles: string[]) => [
  authenticateToken,
  requireRole(allowedRoles),
  authLogging
];
