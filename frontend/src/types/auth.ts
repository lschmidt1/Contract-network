// Authentication Types for Frontend
// These types match our backend authentication system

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
  iat?: number;
  exp?: number;
}

// Authentication response - updated for cookie-based auth
export interface AuthResponse {
  success: boolean;
  data: {
    user: UserProfile;
    refreshToken: string; // Only refresh token in response
    expiresIn: string;
  };
  message: string;
}

// API response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

// Error response
export interface ErrorResponse {
  success: false;
  error: string;
  code: string;
  details?: any;
}
