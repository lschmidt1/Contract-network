# Project Structure & Package Management

## 🏗️ **Monorepo Architecture**

Our project uses a **monorepo structure** with separate package.json files for frontend and backend. This is a modern, scalable approach used by companies like Google, Facebook, and Microsoft.

## 📁 **Directory Structure**

```
contract-network/
├── package.json              # Root workspace configuration
├── .gitignore               # Git ignore rules
├── README.md                # Project overview
├── docs/                    # Documentation
│   ├── README.md
│   ├── backend/
│   ├── frontend/
│   └── learning/
├── backend/                 # Backend application
│   ├── package.json         # Backend dependencies
│   ├── src/
│   ├── env.example
│   └── tsconfig.json
├── frontend/                # Frontend application
│   ├── package.json         # Frontend dependencies
│   ├── src/
│   ├── env.example
│   └── tsconfig.json
└── scripts/                 # Build and deployment scripts
```

## 📦 **Package.json Organization**

### **Root package.json (Workspace)**
```json
{
  "name": "contract-network",
  "version": "1.0.0",
  "private": true,
  "description": "Worker Registration Platform - Monorepo",
  "workspaces": [
    "backend",
    "frontend"
  ],
  "scripts": {
    "dev": "concurrently \"npm run dev:backend\" \"npm run dev:frontend\"",
    "dev:backend": "cd backend && npm run dev",
    "dev:frontend": "cd frontend && npm run dev",
    "build": "npm run build:backend && npm run build:frontend",
    "build:backend": "cd backend && npm run build",
    "build:frontend": "cd frontend && npm run build",
    "install:all": "npm install && cd backend && npm install && cd ../frontend && npm install"
  },
  "devDependencies": {
    "concurrently": "^8.0.0"
  }
}
```

### **Backend package.json**
```json
{
  "name": "contract-network-backend",
  "version": "1.0.0",
  "description": "Backend API for Worker Registration Platform",
  "main": "dist/index.js",
  "scripts": {
    "dev": "nodemon src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  },
  "dependencies": {
    "express": "^4.18.0",
    "pg": "^8.11.0",
    "jsonwebtoken": "^9.0.0",
    "bcryptjs": "^2.4.3",
    "cookie-parser": "^1.4.6"
  },
  "devDependencies": {
    "@types/express": "^4.17.17",
    "@types/pg": "^8.10.0",
    "typescript": "^5.0.0",
    "nodemon": "^3.0.0"
  }
}
```

### **Frontend package.json**
```json
{
  "name": "contract-network-frontend",
  "version": "1.0.0",
  "description": "Frontend for Worker Registration Platform",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "react": "^18.0.0",
    "next": "^14.0.0",
    "tailwindcss": "^3.3.0",
    "zustand": "^4.4.0",
    "react-hook-form": "^7.45.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/node": "^20.0.0",
    "typescript": "^5.0.0"
  }
}
```

## 🎯 **Why This Structure?**

### **Benefits:**

1. **🔧 Clean Separation**
   - Backend and frontend have completely different dependencies
   - No conflicts between React and Express packages
   - Clear boundaries between services

2. **⚡ Performance**
   - Smaller `node_modules` folders
   - Faster dependency installation
   - Faster builds (only build what changed)

3. **🚀 Independent Deployment**
   - Deploy backend to Railway/Render
   - Deploy frontend to Vercel
   - Different deployment strategies for each

4. **👥 Team Organization**
   - Backend team manages backend dependencies
   - Frontend team manages frontend dependencies
   - No conflicts between teams

5. **🔒 Security**
   - Backend secrets stay in backend
   - Frontend environment variables separate
   - Clear separation of concerns

### **Comparison: Single vs Multiple package.json**

| Aspect | Single package.json | Multiple package.json (Current) |
|--------|-------------------|--------------------------------|
| **Dependency Management** | ❌ Mixed, confusing | ✅ Clean separation |
| **Build Performance** | ❌ Slower, builds everything | ✅ Faster, targeted builds |
| **Deployment** | ❌ Must deploy together | ✅ Independent deployment |
| **Team Work** | ❌ Conflicts between teams | ✅ Team autonomy |
| **Maintenance** | ❌ Hard to maintain | ✅ Easy to maintain |
| **Scalability** | ❌ Doesn't scale well | ✅ Scales with project growth |

## 🛠️ **Development Workflow**

### **Initial Setup:**
```bash
# Clone repository
git clone <repo-url>
cd contract-network

# Install all dependencies
npm run install:all

# Or install individually
npm install                    # Root dependencies
cd backend && npm install      # Backend dependencies
cd ../frontend && npm install  # Frontend dependencies
```

### **Development:**
```bash
# Run both frontend and backend
npm run dev

# Run only backend
npm run dev:backend

# Run only frontend
npm run dev:frontend
```

### **Building:**
```bash
# Build both
npm run build

# Build individually
npm run build:backend
npm run build:frontend
```

## 📋 **Best Practices**

### **1. Dependency Management**
- **Keep dependencies minimal** in each package.json
- **Use exact versions** for critical dependencies
- **Regular updates** with `npm audit` and `npm update`

### **2. Scripts Organization**
- **Root scripts** for cross-project operations
- **Project-specific scripts** in their respective package.json
- **Consistent naming** across projects

### **3. Environment Variables**
- **Backend**: `.env` in backend directory
- **Frontend**: `.env.local` in frontend directory
- **Never commit** sensitive information

### **4. Documentation**
- **README.md** in each directory explaining the project
- **Clear setup instructions** for each service
- **API documentation** for backend

## 🔄 **Migration from Single package.json**

If you had a single package.json and want to migrate:

1. **Create separate directories** for frontend and backend
2. **Move dependencies** to appropriate package.json files
3. **Update scripts** to work with new structure
4. **Update documentation** and README files
5. **Test everything** works independently

## 📚 **Related Documentation**

- [Backend Setup](./backend/setup.md)
- [Frontend Setup](./frontend/setup.md)
- [Deployment Guide](./deployment.md)
- [Development Workflow](./development-workflow.md)

---

*This structure follows industry best practices and scales well as the project grows.*
