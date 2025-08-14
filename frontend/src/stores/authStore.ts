// Authentication Store using Zustand
// Manages authentication state across the application

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProfile, UserRole } from '@/types/auth';
import { authAPI, tokenStorage } from '@/services/api';

interface AuthState {
  // State
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    phone?: string;
    dni?: string;
  }) => Promise<boolean>;
  logout: () => void;
  checkAuth: () => Promise<boolean>;
  clearError: () => void;
  updateProfile: (profileData: Partial<UserProfile>) => Promise<boolean>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Login action
      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await authAPI.login({ email, password });
          
          if (response.success) {
            const { user, refreshToken } = response.data;
            
            // Store refresh token and user data
            // Access token is automatically handled by HttpOnly cookie
            tokenStorage.setRefreshToken(refreshToken);
            tokenStorage.setUser(user);
            
            set({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null
            });
            
            return true;
          } else {
            set({
              isLoading: false,
              error: response.message || 'Login failed'
            });
            return false;
          }
        } catch (error: any) {
          const errorMessage = error.response?.data?.error || error.message || 'Login failed';
          set({
            isLoading: false,
            error: errorMessage
          });
          return false;
        }
      },

      // Register action
      register: async (userData) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await authAPI.register(userData);
          
          if (response.success) {
            const { user, refreshToken } = response.data;
            
            // Store refresh token and user data
            // Access token is automatically handled by HttpOnly cookie
            tokenStorage.setRefreshToken(refreshToken);
            tokenStorage.setUser(user);
            
            set({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null
            });
            
            return true;
          } else {
            set({
              isLoading: false,
              error: response.message || 'Registration failed'
            });
            return false;
          }
        } catch (error: any) {
          const errorMessage = error.response?.data?.error || error.message || 'Registration failed';
          set({
            isLoading: false,
            error: errorMessage
          });
          return false;
        }
      },

      // Logout action
      logout: async () => {
        try {
          // Call logout API to clear server-side session
          await authAPI.logout();
        } catch (error) {
          // Continue with logout even if API call fails
          console.warn('Logout API call failed:', error);
        }
        
        // Clear local storage
        tokenStorage.clearTokens();
        
        // Reset state
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          error: null
        });
      },

      // Check authentication status
      checkAuth: async () => {
        const refreshToken = tokenStorage.getRefreshToken();
        const storedUser = tokenStorage.getUser();
        
        if (!refreshToken || !storedUser) {
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false
          });
          return false;
        }

        set({ isLoading: true });
        
        try {
          const response = await authAPI.verifyToken();
          
          if (response.success && response.data.valid) {
            set({
              user: response.data.user,
              isAuthenticated: true,
              isLoading: false
            });
            return true;
          } else {
            // Token is invalid, clear everything
            tokenStorage.clearTokens();
            set({
              user: null,
              isAuthenticated: false,
              isLoading: false
            });
            return false;
          }
        } catch (error) {
          // Token verification failed, clear everything
          tokenStorage.clearTokens();
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false
          });
          return false;
        }
      },

      // Update profile
      updateProfile: async (profileData) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await authAPI.updateProfile(profileData);
          
          if (response.success) {
            const updatedUser = response.data;
            
            // Update stored user data
            tokenStorage.setUser(updatedUser);
            
            set({
              user: updatedUser,
              isLoading: false,
              error: null
            });
            
            return true;
          } else {
            set({
              isLoading: false,
              error: response.message || 'Profile update failed'
            });
            return false;
          }
        } catch (error: any) {
          const errorMessage = error.response?.data?.error || error.message || 'Profile update failed';
          set({
            isLoading: false,
            error: errorMessage
          });
          return false;
        }
      },

      // Clear error
      clearError: () => {
        set({ error: null });
      }
    }),
    {
      name: 'auth-storage', // unique name for localStorage key
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
);

// Selector hooks for easier access to specific parts of the state
export const useUser = () => useAuthStore((state) => state.user);
export const useIsAuthenticated = () => useAuthStore((state) => state.isAuthenticated);
export const useIsLoading = () => useAuthStore((state) => state.isLoading);
export const useAuthError = () => useAuthStore((state) => state.error);
