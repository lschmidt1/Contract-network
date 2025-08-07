# 📦 Package Management & Optimization Guide

This guide covers everything about managing dependencies, bundlers, optimization, and keeping your project healthy.

## 🎯 What is a Bundler?

A **bundler** takes your source code and dependencies, then packages them into optimized files for production.

### Popular Bundlers (2024):

| Bundler | Pros | Cons | Best For |
|---------|------|------|----------|
| **Webpack** | Most popular, highly configurable | Complex setup, slow | Large applications |
| **Vite** | Extremely fast, modern | Newer, smaller ecosystem | Modern apps, React/Vue |
| **Rollup** | Great for libraries | Less feature-rich | Libraries, simple apps |
| **esbuild** | Fastest | Less mature | Simple builds |
| **Parcel** | Zero config | Less control | Quick prototypes |

## 🚀 Our Stack's Bundlers

### Frontend (Next.js)
- **Next.js uses Webpack by default** (configurable)
- **Turbopack** (new, faster alternative)
- **Built-in optimizations**:
  - Code splitting
  - Tree shaking
  - Image optimization
  - CSS optimization

### Backend (Node.js)
- **No bundler needed** (runs directly)
- **TypeScript compilation** (tsc)
- **Development**: ts-node for direct execution

## 📊 Package Management Deep Dive

### **Installation**
```bash
# npm (comes with Node.js)
# Download Node.js from https://nodejs.org/

# yarn
npm install -g yarn

# pnpm
npm install -g pnpm

# Verify installations
npm --version
yarn --version
pnpm --version
```

### npm vs yarn vs pnpm

| Feature | npm | yarn | pnpm |
|---------|-----|------|------|
| **Speed** | Slow | Fast | Fastest |
| **Disk Space** | High | Medium | Low |
| **Security** | Good | Better | Best |
| **Lock File** | package-lock.json | yarn.lock | pnpm-lock.yaml |
| **Workspaces** | Basic | Good | Excellent |

### Why We Use npm:
- **Universal** - Works everywhere
- **Node.js native** - No extra installation
- **Good enough** for learning
- **Easy migration** to others later

## 🔧 Package.json Structure

```json
{
  "name": "backend",
  "version": "1.0.0",
  "description": "Worker registration platform backend",
  "main": "dist/index.js",
  "scripts": {
    "dev": "nodemon src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "test": "jest",
    "lint": "eslint src/**/*.ts",
    "format": "prettier --write src/**/*.ts"
  },
  "dependencies": {
    // Production dependencies
  },
  "devDependencies": {
    // Development-only dependencies
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
```

## 📦 Dependency Types

### Dependencies (`dependencies`)
- **Production code** - Required to run your app
- **Included in production builds**
- **Examples**: express, cors, bcryptjs

### Dev Dependencies (`devDependencies`)
- **Development tools** - Only needed during development
- **Not included in production**
- **Examples**: typescript, nodemon, eslint

### Peer Dependencies (`peerDependencies`)
- **Shared dependencies** - Expected to be provided by the user
- **Examples**: react, react-dom

## 🎯 File Size Optimization

### Frontend Optimization

#### 1. **Code Splitting**
```typescript
// Instead of importing everything
import { everything } from 'huge-library'

// Use dynamic imports
const HeavyComponent = lazy(() => import('./HeavyComponent'))
```

#### 2. **Tree Shaking**
```typescript
// Good - only imports what you need
import { useState } from 'react'

// Bad - imports everything
import * as React from 'react'
```

#### 3. **Bundle Analysis**
```bash
# Install bundle analyzer
npm install -D @next/bundle-analyzer

# Add to next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true'
})
```

### Backend Optimization

#### 1. **TypeScript Compilation**
```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "outDir": "./dist",
    "removeComments": true,
    "sourceMap": false // Disable in production
  }
}
```

#### 2. **Environment Variables**
```bash
# .env.production
NODE_ENV=production
PORT=3000
DATABASE_URL=your_production_db_url
```

## 🔄 Keeping Packages Updated

### 1. **Check for Updates**
```bash
# Check outdated packages
npm outdated

# Check security vulnerabilities
npm audit

# Update packages
npm update
```

### 2. **Automated Updates**
```bash
# Install npm-check-updates
npm install -g npm-check-updates

# Check for updates
ncu

# Update all packages
ncu -u
```

### 3. **Dependabot (GitHub)**
```yaml
# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    open-pull-requests-limit: 10
```

## 📈 Bundle Size Analysis

### Frontend Bundle Analysis
```bash
# Next.js built-in analysis
npm run build
# Check .next/analyze/ for bundle breakdown

# Or use webpack-bundle-analyzer
npm install -D webpack-bundle-analyzer
```

### Backend Size Analysis
```bash
# Check node_modules size
du -sh node_modules

# Check specific package size
npm list --depth=0
```

## 🛠️ Development Tools

### 1. **ESLint** - Code Quality
```bash
npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

### 2. **Prettier** - Code Formatting
```bash
npm install -D prettier
```

### 3. **Husky** - Git Hooks
```bash
npm install -D husky lint-staged
```

## 🔍 Package Security

### 1. **Audit Dependencies**
```bash
# Check for vulnerabilities
npm audit

# Fix automatically
npm audit fix

# Fix with breaking changes
npm audit fix --force
```

### 2. **Lock Files**
- **package-lock.json** - Exact versions
- **yarn.lock** - Yarn's lock file
- **pnpm-lock.yaml** - pnpm's lock file

**Always commit lock files!**

## 📊 Performance Monitoring

### 1. **Bundle Size Monitoring**
```bash
# Install bundle size checker
npm install -D bundle-size

# Add to package.json scripts
"bundle-size": "bundle-size"
```

### 2. **Runtime Performance**
```javascript
// Monitor memory usage
const used = process.memoryUsage()
console.log(`Memory usage: ${Math.round(used.heapUsed / 1024 / 1024)} MB`)
```

## 🎯 Best Practices

### 1. **Version Management**
```json
{
  "dependencies": {
    "express": "^4.18.0",     // ^ = minor updates
    "cors": "~2.8.5",         // ~ = patch updates
    "bcryptjs": "2.4.3"       // Exact version
  }
}
```

### 2. **Scripts Organization**
```json
{
  "scripts": {
    "dev": "nodemon src/index.ts",
    "build": "tsc && npm run clean",
    "start": "node dist/index.js",
    "clean": "rimraf dist",
    "test": "jest",
    "test:watch": "jest --watch",
    "lint": "eslint src/**/*.ts",
    "lint:fix": "eslint src/**/*.ts --fix",
    "format": "prettier --write src/**/*.ts",
    "type-check": "tsc --noEmit"
  }
}
```

### 3. **Environment Management**
```bash
# .env.development
NODE_ENV=development
PORT=3001
DATABASE_URL=postgresql://localhost:5432/dev_db

# .env.production
NODE_ENV=production
PORT=3000
DATABASE_URL=your_production_db_url
```

## 🔄 Migration Strategies

### From npm to yarn
```bash
# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Install yarn
npm install -g yarn

# Install dependencies
yarn install
```

### From yarn to pnpm
```bash
# Remove node_modules and yarn.lock
rm -rf node_modules yarn.lock

# Install pnpm
npm install -g pnpm

# Install dependencies
pnpm install
```

## 📚 Useful Commands

```bash
# Check package sizes
npm list --depth=0

# Find unused dependencies
npm install -D depcheck
npx depcheck

# Update all packages
npx npm-check-updates -u && npm install

# Clean npm cache
npm cache clean --force

# Check for security issues
npm audit

# Install specific version
npm install package@version

# View package info
npm view package
```

---

**Next**: Let's set up our TypeScript configuration and start building the backend! 🚀 