// Authentication Routes
// This file defines all authentication-related API endpoints

import { Router } from 'express';
import { AuthController } from '../controllers/authController';
import { 
  authenticateToken, 
  requireRole, 
  requireWorker, 
  requireCustomer, 
  requireAdmin,
  basicRateLimit 
} from '../middleware/auth';

const router = Router();

// Apply rate limiting to all auth routes
router.use(basicRateLimit(50, 15 * 60 * 1000)); // 50 requests per 15 minutes

// Public routes (no authentication required)
router.post('/register', AuthController.registerUser);
router.post('/login', AuthController.loginUser);
router.post('/refresh', AuthController.refreshToken);
router.get('/verify', AuthController.verifyToken);
router.get('/health', AuthController.authHealth);

// Protected routes (authentication required)
router.use('/profile', authenticateToken); // Apply auth to all profile routes
router.get('/profile', AuthController.getUserProfile);
router.put('/profile', AuthController.updateUserProfile);

// Password management (authenticated)
router.put('/change-password', authenticateToken, AuthController.changePassword);

// Logout (authenticated)
router.post('/logout', authenticateToken, AuthController.logoutUser);

// Role-specific routes
router.get('/worker/profile', requireWorker, AuthController.getUserProfile);
router.get('/customer/profile', requireCustomer, AuthController.getUserProfile);
router.get('/admin/profile', requireAdmin, AuthController.getUserProfile);

// Admin-only routes
router.get('/admin/users', requireAdmin, (req, res) => {
  res.json({
    success: true,
    data: { message: 'Admin users endpoint - to be implemented' },
    message: 'Admin endpoint accessed successfully'
  });
});

// Route documentation
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: {
      service: 'Authentication API',
      version: '1.0.0',
      endpoints: {
        public: [
          'POST /register - User registration',
          'POST /login - User authentication',
          'POST /refresh - Refresh access token',
          'GET /verify - Verify token validity',
          'GET /health - Service health check'
        ],
        protected: [
          'GET /profile - Get user profile',
          'PUT /profile - Update user profile',
          'PUT /change-password - Change password',
          'POST /logout - User logout'
        ],
        roleBased: [
          'GET /worker/profile - Worker profile (worker role required)',
          'GET /customer/profile - Customer profile (customer role required)',
          'GET /admin/profile - Admin profile (admin role required)'
        ]
      },
      authentication: {
        method: 'JWT Bearer Token',
        header: 'Authorization: Bearer <token>',
        tokenExpiry: '24 hours',
        refreshTokenExpiry: '7 days'
      }
    },
    message: 'Authentication API documentation'
  });
});

export default router;
