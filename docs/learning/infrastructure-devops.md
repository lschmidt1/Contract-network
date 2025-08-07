# 🚀 Infrastructure & DevOps Guide

## 🎯 Overview
This guide teaches you modern infrastructure and DevOps practices. We'll learn Docker containerization, CI/CD pipelines, and deployment strategies for our Contract Network platform.

## 🐳 **Docker Containerization**

### **What is Docker?**
Docker packages your application and all its dependencies into a standardized unit called a **container**. Think of it as a lightweight, portable box that runs the same way everywhere.

### **Why Docker?**
- ✅ **Consistency** - Same environment everywhere (dev, staging, production)
- ✅ **Portability** - Run anywhere (local, cloud, any OS)
- ✅ **Isolation** - Each app runs in its own environment
- ✅ **Scalability** - Easy to run multiple instances
- ✅ **Learning Value** - Essential DevOps skill

### **Installation**
```bash
# Windows
# Download from https://www.docker.com/products/docker-desktop/

# macOS
brew install --cask docker

# Ubuntu/Debian
sudo apt update
sudo apt install docker.io docker-compose
sudo systemctl start docker
sudo systemctl enable docker

# Verify installation
docker --version
docker-compose --version
```

### **Docker Concepts**

#### **1. Images vs Containers**
```bash
# Image = Blueprint (like a class in programming)
# Container = Instance (like an object)

# Build an image
docker build -t contract-network-backend .

# Run a container from the image
docker run -p 3001:3001 contract-network-backend

# List running containers
docker ps

# List all containers (including stopped)
docker ps -a
```

#### **2. Dockerfile (Backend)**
```dockerfile
# backend/Dockerfile
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Expose port
EXPOSE 3001

# Start the application
CMD ["npm", "start"]
```

#### **3. Dockerfile (Frontend)**
```dockerfile
# frontend/Dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy built files to nginx
COPY --from=builder /app/.next /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### **4. Docker Compose (Full Stack)**
```yaml
# docker-compose.yml
version: '3.8'

services:
  # PostgreSQL Database
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: contract_network_db
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - contract-network

  # Backend API
  backend:
    build: ./backend
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://postgres:password@postgres:5432/contract_network_db
      - JWT_SECRET=your-super-secret-jwt-key-here
    depends_on:
      - postgres
    networks:
      - contract-network

  # Frontend Application
  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    environment:
      - NEXT_PUBLIC_API_URL=http://localhost:3001
    depends_on:
      - backend
    networks:
      - contract-network

  # Redis (for caching)
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    networks:
      - contract-network

volumes:
  postgres_data:

networks:
  contract-network:
    driver: bridge
```

### **Docker Commands**

#### **Basic Commands**
```bash
# Build an image
docker build -t contract-network-backend ./backend

# Run a container
docker run -p 3001:3001 contract-network-backend

# Run in detached mode (background)
docker run -d -p 3001:3001 contract-network-backend

# Stop a container
docker stop <container_id>

# Remove a container
docker rm <container_id>

# List images
docker images

# Remove an image
docker rmi <image_id>
```

#### **Docker Compose Commands**
```bash
# Start all services
docker-compose up

# Start in detached mode
docker-compose up -d

# Stop all services
docker-compose down

# Rebuild and start
docker-compose up --build

# View logs
docker-compose logs

# View logs for specific service
docker-compose logs backend
```

## 🔄 **CI/CD with GitHub Actions**

### **What is CI/CD?**
- **CI (Continuous Integration)**: Automatically test and build code when you push
- **CD (Continuous Deployment)**: Automatically deploy to production when tests pass

### **Why CI/CD?**
- ✅ **Automation** - No manual deployment steps
- ✅ **Consistency** - Same process every time
- ✅ **Speed** - Deploy multiple times per day
- ✅ **Quality** - Tests run automatically
- ✅ **Rollback** - Easy to revert changes

### **GitHub Actions Workflow**

#### **1. Backend CI/CD**
```yaml
# .github/workflows/backend.yml
name: Backend CI/CD

on:
  push:
    branches: [main]
    paths: ['backend/**']
  pull_request:
    branches: [main]
    paths: ['backend/**']

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: password
          POSTGRES_DB: test_db
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 5432:5432

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
          cache-dependency-path: backend/package-lock.json

      - name: Install dependencies
        run: |
          cd backend
          npm ci

      - name: Run tests
        run: |
          cd backend
          npm test
        env:
          DATABASE_URL: postgresql://postgres:password@localhost:5432/test_db

      - name: Build application
        run: |
          cd backend
          npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Docker Buildx
        uses: docker/setup-buildx-action@v3

      - name: Login to Docker Hub
        uses: docker/login-action@v3
        with:
          username: ${{ secrets.DOCKER_USERNAME }}
          password: ${{ secrets.DOCKER_PASSWORD }}

      - name: Build and push Docker image
        uses: docker/build-push-action@v5
        with:
          context: ./backend
          push: true
          tags: |
            yourusername/contract-network-backend:latest
            yourusername/contract-network-backend:${{ github.sha }}

      - name: Deploy to Railway
        uses: railway/deploy@v1
        with:
          service: backend
          token: ${{ secrets.RAILWAY_TOKEN }}
```

#### **2. Frontend CI/CD**
```yaml
# .github/workflows/frontend.yml
name: Frontend CI/CD

on:
  push:
    branches: [main]
    paths: ['frontend/**']
  pull_request:
    branches: [main]
    paths: ['frontend/**']

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
          cache-dependency-path: frontend/package-lock.json

      - name: Install dependencies
        run: |
          cd frontend
          npm ci

      - name: Run tests
        run: |
          cd frontend
          npm test

      - name: Build application
        run: |
          cd frontend
          npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'

      - name: Install dependencies
        run: |
          cd frontend
          npm ci

      - name: Build application
        run: |
          cd frontend
          npm run build

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          working-directory: ./frontend
```

### **GitHub Secrets Setup**
```bash
# Go to your GitHub repository
# Settings → Secrets and variables → Actions

# Add these secrets:
DOCKER_USERNAME=your-dockerhub-username
DOCKER_PASSWORD=your-dockerhub-password
RAILWAY_TOKEN=your-railway-token
VERCEL_TOKEN=your-vercel-token
VERCEL_ORG_ID=your-vercel-org-id
VERCEL_PROJECT_ID=your-vercel-project-id
```

## 🚀 **Deployment Platforms**

### **1. Vercel (Frontend)**
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy frontend
cd frontend
vercel

# Or deploy from GitHub
# Connect your GitHub repo to Vercel
# Automatic deployments on push to main
```

### **2. Railway (Backend)**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Initialize project
railway init

# Deploy
railway up

# Or deploy from GitHub
# Connect your GitHub repo to Railway
# Automatic deployments on push to main
```

### **3. Render (Alternative)**
```yaml
# render.yaml
services:
  - type: web
    name: contract-network-backend
    env: node
    buildCommand: npm install && npm run build
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
      - key: DATABASE_URL
        fromDatabase:
          name: contract-network-db
          property: connectionString

databases:
  - name: contract-network-db
    databaseName: contract_network_db
    user: postgres
```

## 🔧 **Environment Management**

### **Development Environment**
```bash
# .env.development
NODE_ENV=development
PORT=3001
DATABASE_URL=postgresql://localhost:5432/contract_network_dev
JWT_SECRET=dev-secret-key
FRONTEND_URL=http://localhost:3000
```

### **Production Environment**
```bash
# .env.production
NODE_ENV=production
PORT=3001
DATABASE_URL=postgresql://user:password@host:5432/contract_network_prod
JWT_SECRET=your-super-secret-production-key
FRONTEND_URL=https://your-domain.com
```

### **Environment-Specific Docker Compose**
```yaml
# docker-compose.dev.yml
version: '3.8'
services:
  backend:
    build: ./backend
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://postgres:password@postgres:5432/contract_network_dev
    volumes:
      - ./backend:/app
      - /app/node_modules
    command: npm run dev
```

## 📊 **Monitoring & Logging**

### **1. Application Logging**
```typescript
// backend/src/utils/logger.ts
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
  ],
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

export default logger;
```

### **2. Health Checks**
```typescript
// backend/src/routes/health.ts
import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.get('/health', async (req, res) => {
  try {
    // Check database connection
    await prisma.$queryRaw`SELECT 1`;
    
    res.status(200).json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      memory: process.memoryUsage(),
    });
  } catch (error) {
    res.status(503).json({
      status: 'unhealthy',
      error: error.message,
    });
  }
});

export default router;
```

### **3. Docker Health Checks**
```dockerfile
# backend/Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3001/health || exit 1

CMD ["npm", "start"]
```

## 🔒 **Security Best Practices**

### **1. Docker Security**
```dockerfile
# Use non-root user
FROM node:18-alpine

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

# Change ownership
RUN chown -R nextjs:nodejs /app
USER nextjs

EXPOSE 3001
CMD ["npm", "start"]
```

### **2. Environment Variables**
```bash
# Never commit secrets to Git
# Use environment variables or secrets management

# Good
DATABASE_URL=postgresql://user:password@host:5432/db
JWT_SECRET=your-secret-key

# Bad (don't do this)
DATABASE_URL=postgresql://admin:123456@localhost:5432/db
JWT_SECRET=secret123
```

### **3. Network Security**
```yaml
# docker-compose.yml
services:
  backend:
    # ... other config
    networks:
      - internal
    # Don't expose database to host
    depends_on:
      - postgres

  postgres:
    # ... other config
    networks:
      - internal
    # No ports exposed to host in production

networks:
  internal:
    driver: bridge
```

## 🚀 **Complete Deployment Example**

### **1. Local Development**
```bash
# Start all services locally
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### **2. Production Deployment**
```bash
# Build and push images
docker build -t yourusername/contract-network-backend ./backend
docker push yourusername/contract-network-backend

# Deploy to production
docker-compose -f docker-compose.prod.yml up -d
```

### **3. CI/CD Pipeline**
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Deploy Backend
        run: |
          # Deploy to Railway
          railway up --service backend
      
      - name: Deploy Frontend
        run: |
          # Deploy to Vercel
          vercel --prod
```

## 🎯 **Best Practices**

### **1. Use Multi-Stage Builds**
```dockerfile
# Reduce image size
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS production
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist ./dist
EXPOSE 3001
CMD ["npm", "start"]
```

### **2. Use .dockerignore**
```bash
# .dockerignore
node_modules
npm-debug.log
.git
.gitignore
README.md
.env
.nyc_output
coverage
.nyc_output
.coverage
```

### **3. Use Health Checks**
```yaml
# docker-compose.yml
services:
  backend:
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3001/health"]
      interval: 30s
      timeout: 10s
      retries: 3
```

### **4. Use Secrets Management**
```bash
# Don't hardcode secrets
# Use environment variables or secrets management services

# Good
DATABASE_URL=${DATABASE_URL}
JWT_SECRET=${JWT_SECRET}

# Bad
DATABASE_URL=postgresql://admin:password@localhost:5432/db
```

## 🚀 **Next Steps**

Now that you understand infrastructure:

1. **Practice**: Set up Docker containers for your project
2. **CI/CD**: Create GitHub Actions workflows
3. **Deploy**: Deploy to Vercel and Railway
4. **Monitor**: Add logging and health checks
5. **Scale**: Learn about load balancing and auto-scaling

**Ready to implement?** Let me know when you want to start building the infrastructure! 🎯 