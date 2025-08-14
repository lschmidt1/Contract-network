// Authentication Controller
// This controller handles HTTP requests for authentication endpoints

import { Request, Response } from 'express';
import { authService } from '../services/authService';
import { 
  UserRegistrationRequest, 
  UserLoginRequest, 
  UserUpdateRequest, 
  PasswordChangeRequest,
  AuthenticatedRequest 
} from '../types/auth';
import { ValidationError, AuthenticationError, DatabaseError } from '../types/error';

/**
 * Authentication Controller Class
 * Handles all authentication-related HTTP requests
 */
export class AuthController {

  /**
   * Register a new user
   * POST /api/auth/register
   */
  static async registerUser(req: Request, res: Response) {
    try {
      const userData: UserRegistrationRequest = req.body;

      // Call service to register user
      const result = await authService.registerUser(userData);

      // Return success response
      return res.status(201).json({
        success: true,
        data: {
          user: result.user,
          tokens: result.tokens
        },
        message: 'User registered successfully'
      });

    } catch (error) {
      console.error('Registration error in controller:', error);

      if (error instanceof ValidationError) {
        return res.status(400).json({
          success: false,
          error: error.message,
          code: 'VALIDATION_ERROR'
        });
      }

      if (error instanceof DatabaseError) {
        return res.status(500).json({
          success: false,
          error: 'Failed to register user. Please try again.',
          code: 'DATABASE_ERROR'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Internal server error',
        code: 'INTERNAL_ERROR'
      });
    }
  }

  /**
   * Authenticate user login
   * POST /api/auth/login
   */
  static async loginUser(req: Request, res: Response) {
    try {
      const loginData: UserLoginRequest = req.body;

      // Call service to authenticate user
      const result = await authService.loginUser(loginData);

      // Return success response
      return res.status(200).json({
        success: true,
        data: {
          user: result.user,
          tokens: result.tokens
        },
        message: 'Login successful'
      });

    } catch (error) {
      console.error('Login error in controller:', error);

      if (error instanceof ValidationError) {
        return res.status(400).json({
          success: false,
          error: error.message,
          code: 'VALIDATION_ERROR'
        });
      }

      if (error instanceof AuthenticationError) {
        return res.status(401).json({
          success: false,
          error: error.message,
          code: 'AUTHENTICATION_ERROR'
        });
      }

      if (error instanceof DatabaseError) {
        return res.status(500).json({
          success: false,
          error: 'Authentication failed. Please try again.',
          code: 'DATABASE_ERROR'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Internal server error',
        code: 'INTERNAL_ERROR'
      });
    }
  }

  /**
   * Get user profile (protected route)
   * GET /api/auth/profile
   */
  static async getUserProfile(req: AuthenticatedRequest, res: Response) {
    try {
      // User is already authenticated by middleware
      const userId = req.user!.userId;

      // Call service to get user profile
      const userProfile = await authService.getUserProfile(userId);

      if (!userProfile) {
        return res.status(404).json({
          success: false,
          error: 'User profile not found',
          code: 'NOT_FOUND'
        });
      }

      // Return success response
      return res.status(200).json({
        success: true,
        data: userProfile,
        message: 'Profile retrieved successfully'
      });

    } catch (error) {
      console.error('Get profile error in controller:', error);

      if (error instanceof DatabaseError) {
        return res.status(500).json({
          success: false,
          error: 'Failed to retrieve profile. Please try again.',
          code: 'DATABASE_ERROR'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Internal server error',
        code: 'INTERNAL_ERROR'
      });
    }
  }

  /**
   * Update user profile (protected route)
   * PUT /api/auth/profile
   */
  static async updateUserProfile(req: AuthenticatedRequest, res: Response) {
    try {
      const userId = req.user!.userId;
      const updateData: UserUpdateRequest = req.body;

      // Call service to update user profile
      const updatedProfile = await authService.updateUserProfile(userId, updateData);

      // Return success response
      return res.status(200).json({
        success: true,
        data: updatedProfile,
        message: 'Profile updated successfully'
      });

    } catch (error) {
      console.error('Update profile error in controller:', error);

      if (error instanceof ValidationError) {
        return res.status(400).json({
          success: false,
          error: error.message,
          code: 'VALIDATION_ERROR'
        });
      }

      if (error instanceof DatabaseError) {
        return res.status(500).json({
          success: false,
          error: 'Failed to update profile. Please try again.',
          code: 'DATABASE_ERROR'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Internal server error',
        code: 'INTERNAL_ERROR'
      });
    }
  }

  /**
   * Change user password (protected route)
   * PUT /api/auth/change-password
   */
  static async changePassword(req: AuthenticatedRequest, res: Response) {
    try {
      const userId = req.user!.userId;
      const passwordData: PasswordChangeRequest = req.body;

      // Call service to change password
      const success = await authService.changePassword(userId, passwordData);

      if (success) {
        // Return success response
        return res.status(200).json({
          success: true,
          data: { message: 'Password changed successfully' },
          message: 'Password changed successfully'
        });
      } else {
        return res.status(500).json({
          success: false,
          error: 'Failed to change password',
          code: 'PASSWORD_CHANGE_ERROR'
        });
      }

    } catch (error) {
      console.error('Change password error in controller:', error);

      if (error instanceof ValidationError) {
        return res.status(400).json({
          success: false,
          error: error.message,
          code: 'VALIDATION_ERROR'
        });
      }

      if (error instanceof AuthenticationError) {
        return res.status(401).json({
          success: false,
          error: error.message,
          code: 'AUTHENTICATION_ERROR'
        });
      }

      if (error instanceof DatabaseError) {
        return res.status(500).json({
          success: false,
          error: 'Failed to change password. Please try again.',
          code: 'DATABASE_ERROR'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Internal server error',
        code: 'INTERNAL_ERROR'
      });
    }
  }

  /**
   * Refresh access token
   * POST /api/auth/refresh
   */
  static async refreshToken(req: Request, res: Response) {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        return res.status(400).json({
          success: false,
          error: 'Refresh token is required',
          code: 'MISSING_REFRESH_TOKEN'
        });
      }

      // Call service to refresh token
      const result = await authService.refreshToken(refreshToken);

      // Return success response
      return res.status(200).json({
        success: true,
        data: result.tokens,
        message: 'Token refreshed successfully'
      });

    } catch (error) {
      console.error('Token refresh error in controller:', error);

      if (error instanceof AuthenticationError) {
        return res.status(401).json({
          success: false,
          error: error.message,
          code: 'AUTHENTICATION_ERROR'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Failed to refresh token',
        code: 'TOKEN_REFRESH_ERROR'
      });
    }
  }

  /**
   * Logout user (optional - client-side token removal)
   * POST /api/auth/logout
   */
  static async logoutUser(req: AuthenticatedRequest, res: Response) {
    try {
      // In a stateless JWT system, logout is handled client-side
      // But we can log the logout event and add the token to a blacklist if needed
      
      const userId = req.user?.userId || 'unknown';
      console.log(`🔓 [LOGOUT] User ${userId} logged out`);

      // Return success response
      return res.status(200).json({
        success: true,
        data: { message: 'Logged out successfully' },
        message: 'Logged out successfully'
      });

    } catch (error) {
      console.error('Logout error in controller:', error);

      return res.status(500).json({
        success: false,
        error: 'Logout failed',
        code: 'LOGOUT_ERROR'
      });
    }
  }

  /**
   * Verify token validity
   * GET /api/auth/verify
   */
  static async verifyToken(req: Request, res: Response) {
    try {
      const token = req.headers.authorization?.replace('Bearer ', '') || req.query.token as string;

      if (!token) {
        return res.status(400).json({
          success: false,
          error: 'Token is required',
          code: 'MISSING_TOKEN'
        });
      }

      // Call service to verify token
      const payload = await authService.verifyToken(token);

      // Return success response with token info
      return res.status(200).json({
        success: true,
        data: {
          valid: true,
          userId: payload.userId,
          email: payload.email,
          role: payload.role,
          issuedAt: payload.iat,
          expiresAt: payload.exp
        },
        message: 'Token is valid'
      });

    } catch (error) {
      console.error('Token verification error in controller:', error);

      if (error instanceof AuthenticationError) {
        return res.status(401).json({
          success: false,
          error: error.message,
          code: 'INVALID_TOKEN'
        });
      }

      return res.status(500).json({
        success: false,
        error: 'Token verification failed',
        code: 'VERIFICATION_ERROR'
      });
    }
  }

  /**
   * Health check for authentication service
   * GET /api/auth/health
   */
  static async authHealth(req: Request, res: Response) {
    try {
      // Simple health check
      return res.status(200).json({
        success: true,
        data: {
          service: 'Authentication Service',
          status: 'healthy',
          timestamp: new Date().toISOString(),
          version: '1.0.0'
        },
        message: 'Authentication service is running'
      });

    } catch (error) {
      console.error('Auth health check error:', error);

      return res.status(500).json({
        success: false,
        error: 'Authentication service health check failed',
        code: 'HEALTH_CHECK_ERROR'
      });
    }
  }
}
