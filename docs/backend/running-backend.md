# 🚀 Running the Backend Server

## Overview
This guide explains how to run the Contract Network backend server in different modes and how to test the API endpoints.

## 📋 Prerequisites

### **Install Node.js**
```bash
# Download from https://nodejs.org/
# Or use nvm (Node Version Manager)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18

# Verify installation
node --version  # Should be v18.x.x or higher
npm --version   # Should be 9.x.x or higher
```

### **Install Dependencies**
```bash
cd backend
npm install

# Or install individually
npm install express cors helmet morgan dotenv
npm install --save-dev typescript @types/node @types/express @types/cors @types/morgan
```

## 🎯 Running Options

### 1. Development Mode (Recommended)
```bash
npm run dev
```
**Features:**
- ✅ **Auto-restart** when files change
- ✅ **Hot reload** - no manual restart needed
- ✅ **Error recovery** - automatically restarts on crashes
- ✅ **File watching** - monitors `src/` directory
- ✅ **TypeScript compilation** on-the-fly

**What happens:**
1. Nodemon watches your `src/` directory
2. When you save a file, it automatically restarts
3. TypeScript is compiled to JavaScript
4. Server runs on port 3001 (or PORT env variable)

### 2. Direct TypeScript Execution
```bash
npx ts-node src/index.ts
```
**Features:**
- ✅ **Direct execution** - see immediate output
- ✅ **Good for debugging** - stops on errors
- ❌ **Manual restart** - you need to restart manually
- ❌ **No file watching** - doesn't auto-restart

### 3. Production Build
```bash
npm run build
npm start
```
**Features:**
- ✅ **Optimized** - compiled JavaScript
- ✅ **Production ready** - no development overhead
- ❌ **No auto-restart** - manual restart required

## 🔧 Server Configuration

### Environment Variables
Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

Key variables:
- `PORT=3001` - Server port
- `NODE_ENV=development` - Environment mode
- `DATABASE_URL` - PostgreSQL connection (for later)

### Nodemon Configuration
The server uses `nodemon.json` for development:
```json
{
  "watch": ["src"],
  "ext": "ts,js,json",
  "exec": "ts-node src/index.ts"
}
```

## 🧪 Testing Your API

### Manual Testing with PowerShell
```powershell
# Health check
Invoke-RestMethod -Uri "http://localhost:3001/health" -Method GET

# API info
Invoke-RestMethod -Uri "http://localhost:3001/api" -Method GET

# Worker services
Invoke-RestMethod -Uri "http://localhost:3001/api/workers/services" -Method GET

# Worker list
Invoke-RestMethod -Uri "http://localhost:3001/api/workers" -Method GET
```

### Using the Test Script
We created a PowerShell test script:
```powershell
.\test-api.ps1
```

### Using cURL (if available)
```bash
curl http://localhost:3001/health
curl http://localhost:3001/api/workers/services
```

## 📊 Available Endpoints

### Health & Info
- `GET /health` - Server status
- `GET /api` - API documentation

### Worker Management
- `GET /api/workers` - List all workers
- `GET /api/workers/services` - Get service categories
- `GET /api/workers/:id` - Get specific worker
- `POST /api/workers/register` - Register new worker
- `PUT /api/workers/:id` - Update worker profile

## 🐛 Troubleshooting

### Server Won't Start
1. **Check if port is in use:**
   ```powershell
   netstat -ano | findstr :3001
   ```

2. **Check Node.js version:**
   ```bash
   node --version
   ```

3. **Reinstall dependencies:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

### TypeScript Errors
1. **Check TypeScript config:**
   ```bash
   npx tsc --noEmit
   ```

2. **Clean and rebuild:**
   ```bash
   npm run clean
   npm run build
   ```

### Connection Refused
1. **Verify server is running:**
   - Check terminal for server startup messages
   - Look for "Server running on port 3001"

2. **Check firewall settings:**
   - Windows Firewall might block localhost connections

## 📝 Development Workflow

### Typical Development Session
1. **Start the server:**
   ```bash
   npm run dev
   ```

2. **Make code changes** in `src/` directory
3. **Server auto-restarts** when you save
4. **Test endpoints** using the test script or manual requests
5. **Check logs** in the terminal for errors

### File Structure
```
backend/
├── src/
│   ├── index.ts          # Main server file
│   ├── routes/           # API routes
│   ├── controllers/      # Business logic
│   └── types/           # TypeScript types
├── package.json          # Dependencies & scripts
├── tsconfig.json         # TypeScript config
├── nodemon.json          # Development config
└── test-api.ps1         # API testing script
```

## 🎯 Next Steps

After getting the server running:
1. **Test all endpoints** using the test script
2. **Set up database** (PostgreSQL + Prisma)
3. **Add authentication** (JWT)
4. **Create frontend** (Next.js)
5. **Deploy to production** (Railway/Render)

## 📚 Related Documentation
- [API Documentation](./api/worker-api.md)
- [Database Setup](./database-setup.md)
- [Authentication Setup](./auth-setup.md)
- [Deployment Guide](./deployment.md) 