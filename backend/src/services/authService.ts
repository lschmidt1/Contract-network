// Authentication Service
// This service handles all authentication business logic including user registration, login, and management

import bcrypt from 'bcryptjs';
import pool from '../config/database';
import { 
  UserRegistrationRequest, 
  UserLoginRequest, 
  UserProfile, 
  UserRole, 
  AuthStatus,
  JWTPayload,
  UserUpdateRequest,
  PasswordChangeRequest
} from '../types/auth';
import { generateTokenPair, verifyToken } from '../config/jwt';
import { ValidationError, AuthenticationError, DatabaseError } from '../types/error';

// Password hashing configuration
const SALT_ROUNDS = 12;

/**
 * Authentication Service Interface
 */
interface IAuthService {
  registerUser(data: UserRegistrationRequest): Promise<{ user: UserProfile; tokens: any }>;
  loginUser(data: UserLoginRequest): Promise<{ user: UserProfile; tokens: any }>;
  getUserProfile(userId: string): Promise<UserProfile | null>;
  updateUserProfile(userId: string, data: UserUpdateRequest): Promise<UserProfile>;
  changePassword(userId: string, data: PasswordChangeRequest): Promise<boolean>;
  verifyToken(token: string): Promise<JWTPayload>;
  refreshToken(refreshToken: string): Promise<{ tokens: any }>;
}

/**
 * Authentication Service Class
 * Implements all authentication business logic
 */
export class AuthService implements IAuthService {

  /**
   * Register a new user
   */
  async registerUser(data: UserRegistrationRequest): Promise<{ user: UserProfile; tokens: any }> {
    try {
      // Validate input data
      if (!data.email || !data.password || !data.firstName || !data.lastName || !data.role) {
        throw new ValidationError('Missing required registration fields');
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        throw new ValidationError('Invalid email format');
      }

      // Validate password strength
      if (data.password.length < 8) {
        throw new ValidationError('Password must be at least 8 characters long');
      }

      // Validate role
      if (!Object.values(UserRole).includes(data.role)) {
        throw new ValidationError('Invalid user role');
      }

      const client = await pool.connect();
      try {
        await client.query('BEGIN');

        // Check if user already exists
        const existingUser = await client.query(
          'SELECT id FROM users WHERE email = $1',
          [data.email.toLowerCase()]
        );

        if (existingUser.rows.length > 0) {
          throw new ValidationError('User with this email already exists');
        }

        // Hash password
        const passwordHash = await bcrypt.hash(data.password, SALT_ROUNDS);

        // Create user
        const userInsertQuery = `
          INSERT INTO users (email, password_hash, first_name, last_name, role, status, is_active)
          VALUES ($1, $2, $3, $4, $5, $6, $7)
          RETURNING *
        `;
        
        const userInsertValues = [
          data.email.toLowerCase(),
          passwordHash,
          data.firstName.trim(),
          data.lastName.trim(),
          data.role,
          AuthStatus.PENDING,
          true
        ];

        const userResult = await client.query(userInsertQuery, userInsertValues);
        const newUser = userResult.rows[0];

        // If registering as a worker, create worker profile
        if (data.role === UserRole.WORKER) {
          const workerInsertQuery = `
            INSERT INTO workers (user_id, first_name, last_name, email, dni, business_name)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING id
          `;
          
          const workerInsertValues = [
            newUser.id,
            newUser.first_name,
            newUser.last_name,
            newUser.email,
            data.dni || null,
            `${newUser.first_name} ${newUser.last_name} Services`
          ];

          await client.query(workerInsertQuery, workerInsertValues);
        }

        await client.query('COMMIT');

        // Generate tokens
        const tokens = generateTokenPair({
          userId: newUser.id.toString(),
          email: newUser.email,
          role: newUser.role as UserRole
        });

        // Create user profile response
        const userProfile: UserProfile = {
          id: newUser.id.toString(),
          email: newUser.email,
          firstName: newUser.first_name,
          lastName: newUser.last_name,
          role: newUser.role as UserRole,
          status: newUser.status as AuthStatus,
          phone: newUser.phone || undefined,
          dni: newUser.dni || undefined,
          isActive: newUser.is_active,
          createdAt: new Date(newUser.created_at),
          updatedAt: new Date(newUser.updated_at)
        };

        return { user: userProfile, tokens };

      } catch (transactionError) {
        await client.query('ROLLBACK');
        throw transactionError;
      } finally {
        client.release();
      }

    } catch (error) {
      console.error('Error registering user:', error);
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new DatabaseError('Failed to register user');
    }
  }

  /**
   * Authenticate user login
   */
  async loginUser(data: UserLoginRequest): Promise<{ user: UserProfile; tokens: any }> {
    try {
      // Validate input
      if (!data.email || !data.password) {
        throw new ValidationError('Email and password are required');
      }

      // Find user by email
      const userQuery = `
        SELECT id, email, password_hash, first_name, last_name, role, status, 
               phone, dni, is_active, created_at, updated_at
        FROM users 
        WHERE email = $1 AND is_active = true
      `;
      
      const userResult = await pool.query(userQuery, [data.email.toLowerCase()]);
      
      if (userResult.rows.length === 0) {
        throw new AuthenticationError('Invalid email or password');
      }

      const user = userResult.rows[0];

      // Verify password
      const isPasswordValid = await bcrypt.compare(data.password, user.password_hash);
      if (!isPasswordValid) {
        throw new AuthenticationError('Invalid email or password');
      }

      // Check if user is active
      if (!user.is_active) {
        throw new AuthenticationError('Account is deactivated');
      }

      // Generate tokens
      const tokens = generateTokenPair({
        userId: user.id.toString(),
        email: user.email,
        role: user.role as UserRole
      });

      // Create user profile response
      const userProfile: UserProfile = {
        id: user.id.toString(),
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role as UserRole,
        status: user.status as AuthStatus,
        phone: user.phone || undefined,
        dni: user.dni || undefined,
        isActive: user.is_active,
        createdAt: new Date(user.created_at),
        updatedAt: new Date(user.updated_at)
      };

      return { user: userProfile, tokens };

    } catch (error) {
      console.error('Error logging in user:', error);
      if (error instanceof ValidationError || error instanceof AuthenticationError) {
        throw error;
      }
      throw new DatabaseError('Failed to authenticate user');
    }
  }

  /**
   * Get user profile by ID
   */
  async getUserProfile(userId: string): Promise<UserProfile | null> {
    try {
      const query = `
        SELECT id, email, first_name, last_name, role, status, phone, dni, 
               is_active, created_at, updated_at
        FROM users 
        WHERE id = $1 AND is_active = true
      `;
      
      const result = await pool.query(query, [userId]);
      
      if (result.rows.length === 0) {
        return null;
      }

      const user = result.rows[0];
      
      return {
        id: user.id.toString(),
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role as UserRole,
        status: user.status as AuthStatus,
        phone: user.phone || undefined,
        dni: user.dni || undefined,
        isActive: user.is_active,
        createdAt: new Date(user.created_at),
        updatedAt: new Date(user.updated_at)
      };

    } catch (error) {
      console.error('Error getting user profile:', error);
      throw new DatabaseError('Failed to retrieve user profile');
    }
  }

  /**
   * Update user profile
   */
  async updateUserProfile(userId: string, data: UserUpdateRequest): Promise<UserProfile> {
    try {
      const updateFields: string[] = [];
      const updateValues: any[] = [];
      let paramIndex = 1;

      // Build dynamic update query
      if (data.firstName) {
        updateFields.push(`first_name = $${paramIndex++}`);
        updateValues.push(data.firstName.trim());
      }
      if (data.lastName) {
        updateFields.push(`last_name = $${paramIndex++}`);
        updateValues.push(data.lastName.trim());
      }
      if (data.phone) {
        updateFields.push(`phone = $${paramIndex++}`);
        updateValues.push(data.phone.trim());
      }
      if (data.dni) {
        updateFields.push(`dni = $${paramIndex++}`);
        updateValues.push(data.dni.trim());
      }

      if (updateFields.length === 0) {
        throw new ValidationError('No fields to update');
      }

      updateFields.push(`updated_at = NOW()`);
      updateValues.push(userId);

      const query = `
        UPDATE users 
        SET ${updateFields.join(', ')}
        WHERE id = $${paramIndex}
        RETURNING *
      `;

      const result = await pool.query(query, updateValues);
      
      if (result.rows.length === 0) {
        throw new ValidationError('User not found');
      }

      const updatedUser = result.rows[0];
      
      return {
        id: updatedUser.id.toString(),
        email: updatedUser.email,
        firstName: updatedUser.first_name,
        lastName: updatedUser.last_name,
        role: updatedUser.role as UserRole,
        status: updatedUser.status as AuthStatus,
        phone: updatedUser.phone || undefined,
        dni: updatedUser.dni || undefined,
        isActive: updatedUser.is_active,
        createdAt: new Date(updatedUser.created_at),
        updatedAt: new Date(updatedUser.updated_at)
      };

    } catch (error) {
      console.error('Error updating user profile:', error);
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new DatabaseError('Failed to update user profile');
    }
  }

  /**
   * Change user password
   */
  async changePassword(userId: string, data: PasswordChangeRequest): Promise<boolean> {
    try {
      // Get current user
      const userQuery = 'SELECT password_hash FROM users WHERE id = $1';
      const userResult = await pool.query(userQuery, [userId]);
      
      if (userResult.rows.length === 0) {
        throw new ValidationError('User not found');
      }

      const user = userResult.rows[0];

      // Verify current password
      const isCurrentPasswordValid = await bcrypt.compare(data.currentPassword, user.password_hash);
      if (!isCurrentPasswordValid) {
        throw new AuthenticationError('Current password is incorrect');
      }

      // Validate new password
      if (data.newPassword.length < 8) {
        throw new ValidationError('New password must be at least 8 characters long');
      }

      // Hash new password
      const newPasswordHash = await bcrypt.hash(data.newPassword, SALT_ROUNDS);

      // Update password
      const updateQuery = `
        UPDATE users 
        SET password_hash = $1, updated_at = NOW()
        WHERE id = $2
      `;
      
      await pool.query(updateQuery, [newPasswordHash, userId]);

      return true;

    } catch (error) {
      console.error('Error changing password:', error);
      if (error instanceof ValidationError || error instanceof AuthenticationError) {
        throw error;
      }
      throw new DatabaseError('Failed to change password');
    }
  }

  /**
   * Verify JWT token
   */
  async verifyToken(token: string): Promise<JWTPayload> {
    try {
      return verifyToken(token);
    } catch (error) {
      console.error('Error verifying token:', error);
      throw new AuthenticationError('Invalid or expired token');
    }
  }

  /**
   * Refresh access token using refresh token
   */
  async refreshToken(refreshToken: string): Promise<{ tokens: any }> {
    try {
      // Verify refresh token
      const payload = verifyToken(refreshToken);
      
      // Get user to ensure they still exist and are active
      const user = await this.getUserProfile(payload.userId);
      if (!user || !user.isActive) {
        throw new AuthenticationError('User not found or inactive');
      }

      // Generate new token pair
      const tokens = generateTokenPair({
        userId: payload.userId,
        email: payload.email,
        role: payload.role
      });

      return { tokens };

    } catch (error) {
      console.error('Error refreshing token:', error);
      throw new AuthenticationError('Failed to refresh token');
    }
  }
}

// Export service instance
export const authService = new AuthService();
export default authService;
