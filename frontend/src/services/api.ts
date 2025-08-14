// API Service for Frontend
// Handles all communication with our backend API

import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  UserRegistrationRequest, 
  UserLoginRequest, 
  UserProfile, 
  AuthResponse, 
  ApiResponse,
  ErrorResponse 
} from '@/types/auth';

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important: This allows cookies to be sent with requests
});

// Request interceptor - no need to manually add access token as it's in HttpOnly cookie
api.interceptors.request.use(
  (config) => {
    // Access token is automatically sent via HttpOnly cookie
    // No need to manually add Authorization header
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          const response = await api.post('/auth/refresh', { refreshToken });
          const { refreshToken: newRefreshToken } = response.data.data;
          
          // Update refresh token in localStorage
          localStorage.setItem('refreshToken', newRefreshToken);
          
          // Access token is automatically set as HttpOnly cookie by the server
          // Retry the original request
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, redirect to login
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        window.location.href = '/auth';
      }
    }

    return Promise.reject(error);
  }
);

// Authentication API methods
export const authAPI = {
  // Register a new user
  async register(userData: UserRegistrationRequest): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await api.post('/auth/register', userData);
    return response.data;
  },

  // Login user
  async login(loginData: UserLoginRequest): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await api.post('/auth/login', loginData);
    return response.data;
  },

  // Get user profile
  async getProfile(): Promise<ApiResponse<UserProfile>> {
    const response: AxiosResponse<ApiResponse<UserProfile>> = await api.get('/auth/profile');
    return response.data;
  },

  // Update user profile
  async updateProfile(profileData: Partial<UserProfile>): Promise<ApiResponse<UserProfile>> {
    const response: AxiosResponse<ApiResponse<UserProfile>> = await api.put('/auth/profile', profileData);
    return response.data;
  },

  // Change password
  async changePassword(currentPassword: string, newPassword: string): Promise<ApiResponse<{ message: string }>> {
    const response: AxiosResponse<ApiResponse<{ message: string }>> = await api.put('/auth/change-password', {
      currentPassword,
      newPassword
    });
    return response.data;
  },

  // Logout user
  async logout(): Promise<ApiResponse<{ message: string }>> {
    const response: AxiosResponse<ApiResponse<{ message: string }>> = await api.post('/auth/logout');
    return response.data;
  },

  // Verify token
  async verifyToken(): Promise<ApiResponse<{ valid: boolean; user: UserProfile }>> {
    const response: AxiosResponse<ApiResponse<{ valid: boolean; user: UserProfile }>> = await api.get('/auth/verify');
    return response.data;
  },

  // Health check
  async healthCheck(): Promise<ApiResponse<{ service: string; status: string; timestamp: string; version: string }>> {
    const response: AxiosResponse<ApiResponse<{ service: string; status: string; timestamp: string; version: string }>> = await api.get('/auth/health');
    return response.data;
  }
};

// Worker API methods
export const workerAPI = {
  // Get all workers
  async getWorkers(filters?: any): Promise<ApiResponse<any[]>> {
    const response: AxiosResponse<ApiResponse<any[]>> = await api.get('/workers', { params: filters });
    return response.data;
  },

  // Get worker by ID
  async getWorker(id: string): Promise<ApiResponse<any>> {
    const response: AxiosResponse<ApiResponse<any>> = await api.get(`/workers/${id}`);
    return response.data;
  },

  // Register new worker
  async registerWorker(workerData: any): Promise<ApiResponse<any>> {
    const response: AxiosResponse<ApiResponse<any>> = await api.post('/workers/register', workerData);
    return response.data;
  },

  // Update worker
  async updateWorker(id: string, workerData: any): Promise<ApiResponse<any>> {
    const response: AxiosResponse<ApiResponse<any>> = await api.put(`/workers/${id}`, workerData);
    return response.data;
  },

  // Get service categories
  async getServiceCategories(): Promise<ApiResponse<any[]>> {
    const response: AxiosResponse<ApiResponse<any[]>> = await api.get('/workers/services');
    return response.data;
  }
};

// Utility functions - updated for cookie-based auth
export const tokenStorage = {
  // Only store refresh token in localStorage
  setRefreshToken(refreshToken: string) {
    localStorage.setItem('refreshToken', refreshToken);
  },

  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  },

  clearTokens() {
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  },

  setUser(user: UserProfile) {
    localStorage.setItem('user', JSON.stringify(user));
  },

  getUser(): UserProfile | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
};

export default api;
