# 🔧 Backend Middleware & Imports Guide

## 🎯 Overview
This guide explains all the middleware packages used in your Contract Network backend, their purpose, installation, and usage.

## 📦 Package Installation

### **Install All Dependencies**
```bash
cd backend
npm install express cors helmet morgan dotenv
```

### **Install Individual Packages**
```bash
# Core framework
npm install express

# Cross-origin resource sharing
npm install cors

# Security headers
npm install helmet

# HTTP request logging
npm install morgan

# Environment variables
npm install dotenv
```

### **Install TypeScript Types**
```bash
npm install --save-dev @types/express @types/cors @types/morgan
```

## 🔍 Detailed Import Explanations

### **1. Express.js - Core Framework**

#### **Installation**
```bash
npm install express
npm install --save-dev @types/express
```

#### **Import**
```typescript
import express, { Application, Request, Response, NextFunction } from 'express';
```

#### **What it is:**
- **Express.js** - The most popular Node.js web framework
- **Application** - TypeScript type for the Express app instance
- **Request, Response, NextFunction** - TypeScript types for middleware parameters

#### **What it does:**
- Creates HTTP server
- Handles routing (GET, POST, PUT, DELETE)
- Processes requests and sends responses
- Provides middleware system

#### **Usage in your code:**
```typescript
const app: Application = express(); // Create Express app
app.get('/health', (req: Request, res: Response) => { ... }); // Define routes
```

#### **Why you need it:**
- **Foundation** - All Node.js web applications need a framework
- **Routing** - Handles different HTTP methods and URLs
- **Middleware** - Provides plugin system for additional functionality

---

### **2. CORS - Cross-Origin Resource Sharing**

#### **Installation**
```bash
npm install cors
npm install --save-dev @types/cors
```

#### **Import**
```typescript
import cors from 'cors';
```

#### **What it is:**
- **CORS** - Allows your API to accept requests from different domains
- Essential for frontend-backend communication

#### **What it does:**
- Enables cross-origin requests (frontend from `localhost:3000` to backend `localhost:3001`)
- Handles preflight requests (browser security checks)
- Controls which domains can access your API

#### **Usage in your code:**
```typescript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000', // Allow frontend
  credentials: true // Allow cookies/authentication
}));
```

#### **Configuration Options:**
```typescript
// Basic setup
app.use(cors());

// Custom configuration
app.use(cors({
  origin: ['http://localhost:3000', 'https://yourdomain.com'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

#### **Why you need it:**
- **Browser Security** - Without CORS, your frontend can't call your backend API
- **Development** - Allows localhost frontend to communicate with localhost backend
- **Production** - Enables your deployed frontend to call your deployed backend

---

### **3. Helmet - Security Headers**

#### **Installation**
```bash
npm install helmet
```

#### **Import**
```typescript
import helmet from 'helmet';
```

#### **What it is:**
- **Security middleware** that sets various HTTP headers
- Protects against common web vulnerabilities

#### **What it does:**
- Sets `X-Content-Type-Options: nosniff` (prevents MIME type sniffing)
- Sets `X-Frame-Options: DENY` (prevents clickjacking)
- Sets `X-XSS-Protection: 1; mode=block` (XSS protection)
- Sets `Strict-Transport-Security` (HTTPS enforcement)
- Removes `X-Powered-By: Express` header (hides server info)

#### **Usage in your code:**
```typescript
app.use(helmet()); // Apply security headers to all routes
```

#### **Advanced Configuration:**
```typescript
// Custom helmet configuration
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"]
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));
```

#### **Why you need it:**
- **Security Best Practice** - Protects against common attacks
- **Production Requirement** - Most hosting platforms expect security headers
- **OWASP Compliance** - Follows web security standards

---

### **4. Morgan - HTTP Request Logging**

#### **Installation**
```bash
npm install morgan
npm install --save-dev @types/morgan
```

#### **Import**
```typescript
import morgan from 'morgan';
```

#### **What it is:**
- **HTTP request logger middleware**
- Logs all incoming requests to your API

#### **What it does:**
- Logs request method, URL, status code, response time
- Helps with debugging and monitoring
- Shows who's accessing your API and when

#### **Usage in your code:**
```typescript
app.use(morgan('combined')); // Log in combined format
```

#### **Available Formats:**
```typescript
// Different logging formats
app.use(morgan('combined'));     // Standard Apache combined log output
app.use(morgan('common'));       // Standard Apache common log output
app.use(morgan('dev'));          // Colored by response status for development
app.use(morgan('short'));        // Shorter than default
app.use(morgan('tiny'));         // The minimal output

// Custom format
app.use(morgan(':method :url :status :res[content-length] - :response-time ms'));
```

#### **Example Output:**
```
::1 - - [04/Aug/2025:22:20:20 +0000] "GET /health HTTP/1.1" 200 156
::1 - - [04/Aug/2025:22:20:20 +0000] "GET /api/workers/services HTTP/1.1" 200 1245
```

#### **Why you need it:**
- **Debugging** - See what requests are coming in
- **Monitoring** - Track API usage and performance
- **Development** - Understand how your API is being used
- **Production** - Monitor server health and traffic

---

### **5. Dotenv - Environment Variables**

#### **Installation**
```bash
npm install dotenv
```

#### **Import**
```typescript
import dotenv from 'dotenv';
```

#### **What it is:**
- **Environment variable loader**
- Loads variables from `.env` file into `process.env`

#### **What it does:**
- Reads `.env` file in your project root
- Makes variables available as `process.env.VARIABLE_NAME`
- Keeps sensitive data (passwords, API keys) out of your code

#### **Usage in your code:**
```typescript
dotenv.config(); // Load .env file
const PORT = process.env.PORT || 3001; // Use environment variable
```

#### **Example `.env` file:**
```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/contract_network_db

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=7d

# Frontend URL for CORS
FRONTEND_URL=http://localhost:3000

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads

# MercadoPago Integration
MERCADOPAGO_ACCESS_TOKEN=your-mercadopago-token
MERCADOPAGO_PUBLIC_KEY=your-mercadopago-public-key

# SMS Configuration
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
TWILIO_PHONE_NUMBER=+1234567890

# Redis Configuration
REDIS_URL=redis://localhost:6379

# Logging
LOG_LEVEL=info
LOG_FILE=./logs/app.log

# Security
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# API Configuration
API_VERSION=v1
API_PREFIX=/api
```

#### **Environment-Specific Files:**
```bash
# Development
.env.development

# Production
.env.production

# Test
.env.test
```

#### **Why you need it:**
- **Security** - Don't hardcode secrets in code
- **Configuration** - Different settings for dev/production
- **Best Practice** - Environment-specific configuration
- **Deployment** - Easy to change settings without code changes

---

## 🔧 Additional Middleware

### **6. Express JSON Parser**

#### **What it does:**
- Parses incoming JSON request bodies
- Makes `req.body` available in your route handlers
- `limit: '10mb'` - allows large JSON payloads (for file uploads)

#### **Usage:**
```typescript
app.use(express.json({ limit: '10mb' }));
```

#### **Example:**
```typescript
// POST /api/workers/register
app.post('/register', (req, res) => {
  const workerData = req.body; // JSON data from request
  // req.body = { firstName: "Juan", lastName: "Pérez", ... }
});
```

### **7. Express URL Encoded Parser**

#### **What it does:**
- Parses URL-encoded form data
- Handles traditional HTML form submissions
- `extended: true` - allows rich objects and arrays

#### **Usage:**
```typescript
app.use(express.urlencoded({ extended: true }));
```

#### **Example:**
```typescript
// Form submission: <form method="POST" action="/api/workers/register">
app.post('/register', (req, res) => {
  const formData = req.body; // Form data from request
  // req.body = { firstName: "Juan", lastName: "Pérez", ... }
});
```

---

## 🎯 Middleware Order

The order of middleware is crucial for proper functionality:

```typescript
// 1. Security first
app.use(helmet());

// 2. CORS for cross-origin requests
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// 3. Logging
app.use(morgan('combined'));

// 4. Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// 5. Your routes
app.use('/api/workers', workerRoutes);

// 6. Error handling last
app.use((error, req, res, next) => { ... });
```

### **Why this order matters:**

1. **Security** first (helmet) - Protect before processing
2. **Cross-origin** handling (cors) - Allow requests from frontend
3. **Logging** before processing - Track all requests
4. **Body parsing** before routes - Prepare request data
5. **Routes** in the middle - Process business logic
6. **Error handling** last - Catch any remaining errors

---

## 🚀 Complete Setup Example

### **1. Install Dependencies**
```bash
cd backend
npm install express cors helmet morgan dotenv
npm install --save-dev @types/express @types/cors @types/morgan
```

### **2. Create Environment File**
```bash
# Copy example file
cp .env.example .env

# Edit with your values
nano .env
```

### **3. Server Setup**
```typescript
import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3001;

// Middleware in correct order
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Your routes here
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'OK' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
```

### **4. Test Your Setup**
```bash
# Start the server
npm run dev

# Test in another terminal
curl http://localhost:3001/health
```

---

## 📚 Related Documentation

- [Running the Backend](./running-backend.md) - How to start and manage your server
- [API Documentation](../api/worker-api.md) - Complete API reference
- [Error Handling](./error-handling.md) - Custom error classes and middleware
- [Database Setup](./database-setup.md) - PostgreSQL and Prisma configuration

---

## 🎉 Summary

These middleware packages create a **production-ready Express.js server**:

- **`express`** - Core web framework
- **`cors`** - Enables frontend-backend communication
- **`helmet`** - Adds security headers
- **`morgan`** - Logs HTTP requests
- **`dotenv`** - Manages environment variables

Together, they provide:
- ✅ **Security** (helmet)
- ✅ **Cross-origin support** (cors)
- ✅ **Request logging** (morgan)
- ✅ **Environment configuration** (dotenv)
- ✅ **Body parsing** (express.json/urlencoded)

This is a **professional setup** that you'd see in production applications! 🚀 