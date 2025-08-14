// JWT Configuration and Utilities
// This file handles JWT token generation, verification, and configuration

import jwt, { SignOptions, VerifyOptions } from 'jsonwebtoken';
import { JWTPayload } from '../types/auth';

// JWT Configuration
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '24h';
const JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || '7d';

// JWT Options
const JWT_OPTIONS: SignOptions = {
  expiresIn: JWT_EXPIRES_IN as any,
  issuer: 'contract-network-api',
  audience: 'contract-network-users'
};

const REFRESH_TOKEN_OPTIONS: SignOptions = {
  expiresIn: JWT_REFRESH_EXPIRES_IN as any,
  issuer: 'contract-network-api',
  audience: 'contract-network-users'
};

/**
 * Generate JWT token for user
 * @param payload - User data to encode in token
 * @returns JWT token string
 */
export const generateToken = (payload: Omit<JWTPayload, 'iat' | 'exp'>): string => {
  try {
    return jwt.sign(payload, JWT_SECRET, JWT_OPTIONS);
  } catch (error) {
    console.error('Error generating JWT token:', error);
    throw new Error('Failed to generate authentication token');
  }
};

/**
 * Generate refresh token for user
 * @param payload - User data to encode in refresh token
 * @returns JWT refresh token string
 */
export const generateRefreshToken = (payload: Omit<JWTPayload, 'iat' | 'exp'>): string => {
  try {
    return jwt.sign(payload, JWT_SECRET, REFRESH_TOKEN_OPTIONS);
  } catch (error) {
    console.error('Error generating refresh token:', error);
    throw new Error('Failed to generate refresh token');
  }
};

/**
 * Verify JWT token
 * @param token - JWT token to verify
 * @returns Decoded JWT payload
 */
export const verifyToken = (token: string): JWTPayload => {
  try {
    const verifyOptions: VerifyOptions = {
      issuer: JWT_OPTIONS.issuer,
      audience: JWT_OPTIONS.audience as string
    };
    
    const decoded = jwt.verify(token, JWT_SECRET, verifyOptions) as JWTPayload;
    
    return decoded;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new Error('Token has expired');
    } else if (error instanceof jwt.JsonWebTokenError) {
      throw new Error('Invalid token');
    } else {
      console.error('JWT verification error:', error);
      throw new Error('Token verification failed');
    }
  }
};

/**
 * Decode JWT token without verification (for debugging)
 * @param token - JWT token to decode
 * @returns Decoded JWT payload (unverified)
 */
export const decodeToken = (token: string): any => {
  try {
    return jwt.decode(token);
  } catch (error) {
    console.error('Error decoding JWT token:', error);
    throw new Error('Failed to decode token');
  }
};

/**
 * Get token expiration time
 * @param token - JWT token
 * @returns Expiration timestamp
 */
export const getTokenExpiration = (token: string): number | null => {
  try {
    const decoded = jwt.decode(token) as any;
    return decoded?.exp || null;
  } catch (error) {
    console.error('Error getting token expiration:', error);
    return null;
  }
};

/**
 * Check if token is expired
 * @param token - JWT token
 * @returns True if token is expired
 */
export const isTokenExpired = (token: string): boolean => {
  try {
    const expiration = getTokenExpiration(token);
    if (!expiration) return true;
    
    const now = Math.floor(Date.now() / 1000);
    return now >= expiration;
  } catch (error) {
    console.error('Error checking token expiration:', error);
    return true;
  }
};

/**
 * Generate token pair (access + refresh)
 * @param payload - User data to encode
 * @returns Object with access and refresh tokens
 */
export const generateTokenPair = (payload: Omit<JWTPayload, 'iat' | 'exp'>) => {
  const accessToken = generateToken(payload);
  const refreshToken = generateRefreshToken(payload);
  
  return {
    accessToken,
    refreshToken,
    expiresIn: JWT_EXPIRES_IN
  };
};

// Export configuration constants
export const JWT_CONFIG = {
  SECRET: JWT_SECRET,
  EXPIRES_IN: JWT_EXPIRES_IN,
  REFRESH_EXPIRES_IN: JWT_REFRESH_EXPIRES_IN,
  OPTIONS: JWT_OPTIONS,
  REFRESH_OPTIONS: REFRESH_TOKEN_OPTIONS
};
