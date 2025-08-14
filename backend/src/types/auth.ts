import { Request } from 'express';

// Authentication Types and Interfaces
// This file defines all the data structures for our authentication system

export enum UserRole {
  WORKER = 'worker',
  CUSTOMER = 'customer',
  ADMIN = 'admin'
}

export enum AuthStatus {
  PENDING = 'pending',
  ACTIVE = 'active',
  SUSPENDED = 'suspended',
  VERIFIED = 'verified'
}

// User registration request
export interface UserRegistrationRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  phone?: string;
  dni?: string;
}

// User login request
export interface UserLoginRequest {
  email: string;
  password: string;
}

// User profile data
export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  status: AuthStatus;
  phone?: string;
  dni?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// JWT payload structure
export interface JWTPayload {
  userId: string;
  email: string;
  role: UserRole;
  iat?: number; // issued at
  exp?: number; // expiration
}

// Authentication response
export interface AuthResponse {
  success: boolean;
  data: {
    user: UserProfile;
    token: string;
    refreshToken?: string;
  };
  message: string;
}

// Token response
export interface TokenResponse {
  success: boolean;
  data: {
    token: string;
    refreshToken?: string;
    expiresIn: number;
  };
  message: string;
}

// Password change request
export interface PasswordChangeRequest {
  currentPassword: string;
  newPassword: string;
}

// Password reset request
export interface PasswordResetRequest {
  email: string;
}

// Password reset confirmation
export interface PasswordResetConfirmRequest {
  token: string;
  newPassword: string;
}

// User update request
export interface UserUpdateRequest {
  firstName?: string;
  lastName?: string;
  phone?: string;
  dni?: string;
}

// Authentication middleware request extension
export interface AuthenticatedRequest extends Request {
  user?: JWTPayload;
}

// Error responses for authentication
export interface AuthErrorResponse {
  success: false;
  error: string;
  code: string;
  details?: any;
}

// Success responses for authentication
export interface AuthSuccessResponse {
  success: true;
  data: any;
  message: string;
}

// Combined response type
export type AuthApiResponse = AuthSuccessResponse | AuthErrorResponse;
