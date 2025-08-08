# 🏗️ **Backend Architecture Guide**

This document explains the fundamental backend architecture patterns and concepts we've implemented in our Contract Network platform.

## 📚 **Table of Contents**
- [MVC vs Service Layer Architecture](#mvc-vs-service-layer-architecture)
- [Folder Structure](#folder-structure)
- [TypeScript Build Process](#typescript-build-process)
- [Architecture Layers Explained](#architecture-layers-explained)
- [Modern vs Traditional Patterns](#modern-vs-traditional-patterns)
- [Implementation Examples](#implementation-examples)

---

## 🏛️ **MVC vs Service Layer Architecture**

### **Traditional MVC Pattern**
```
Request → Routes → Controllers → Models → Database
                            ↓
Response ← JSON ← Logic ← Data ← Results
```

### **Modern Service Layer Pattern (What We Use)**
```
Request → Routes → Controllers → Services → Database
                            ↓
Response ← JSON ← Logic ← Business Logic ← Results
```

### **Key Difference**
- **Models**: Pure database operations (CRUD only)
- **Services**: Database operations + business logic + validation

---

## 📁 **Folder Structure**

### **Our Current Structure**
```
backend/
├── src/                    ← Source code (TypeScript)
│   ├── config/            ← Configuration files
│   │   └── database.ts    ← Database connection setup
│   ├── controllers/       ← HTTP request handlers
│   │   └── workerController.ts
│   ├── services/          ← Business logic + database operations
│   │   └── workerService.ts
│   ├── routes/            ← URL endpoint definitions
│   │   └── workers.ts
│   ├── types/             ← TypeScript interfaces
│   │   ├── worker.ts
│   │   └── error.ts
│   └── index.ts           ← Main server file
├── dist/                   ← Compiled JavaScript (DON'T EDIT!)
│   └── [auto-generated]
├── package.json
└── tsconfig.json
```

### **Alternative Structures**

#### **Traditional MVC**
```
backend/src/
├── models/          ← Database operations only
├── views/           ← Templates (for web apps)
├── controllers/     ← HTTP + some business logic
└── routes/         ← URL mapping
```

#### **Domain-Driven Design**
```
backend/src/
├── domains/
│   ├── workers/
│   │   ├── worker.service.ts
│   │   ├── worker.controller.ts
│   │   └── worker.types.ts
│   └── auth/
│       ├── auth.service.ts
│       └── auth.controller.ts
```

---

## 🔄 **TypeScript Build Process**

### **The Compilation Flow**
```
src/services/workerService.ts (TypeScript)
              ↓ npm run build (tsc)
dist/services/workerService.js (JavaScript)
              ↓ node dist/index.js
          Running Application
```

### **Key Commands**
```bash
# Development (runs TypeScript directly)
npm run dev

# Production build
npm run build    # Compile TS → JS
npm start        # Run compiled JS

# Clean build artifacts
npm run clean    # Remove dist/ folder
```

### **Important Rules**
- ✅ **ALWAYS edit files in `src/`**
- ❌ **NEVER edit files in `dist/`** (auto-generated)
- 🗑️ **`dist/` can be deleted** anytime (rebuilt with `npm run build`)
- 📝 **`dist/` should be in `.gitignore`**

---

## 🏗️ **Architecture Layers Explained**

### **1. Routes Layer** 📱
**Purpose**: Map HTTP endpoints to controller methods

```typescript
// routes/workers.ts
router.get('/workers', WorkerController.getWorkers);
router.post('/workers', WorkerController.createWorker);
router.get('/workers/:id', WorkerController.getWorkerById);
```

**Responsibilities**:
- URL pattern definition (`/api/workers`)
- HTTP method mapping (GET, POST, PUT, DELETE)
- Middleware attachment (auth, validation)
- Route parameters extraction

---

### **2. Controllers Layer** 🎮
**Purpose**: Handle HTTP requests and responses

```typescript
// controllers/workerController.ts
class WorkerController {
  static async getWorkers(req: Request, res: Response) {
    try {
      // 1. Extract query parameters
      const filters = req.query;
      
      // 2. Call service to do business logic
      const workers = await workerService.getAllWorkers(filters);
      
      // 3. Format and return HTTP response
      res.status(200).json({
        success: true,
        data: workers
      });
    } catch (error) {
      // 4. Handle errors with proper HTTP status
      res.status(500).json({ error: error.message });
    }
  }
}
```

**Responsibilities**:
- Extract data from HTTP requests (body, params, query)
- Call appropriate service methods
- Format responses (JSON, status codes)
- Handle HTTP-specific errors
- Input validation (basic)

---

### **3. Services Layer** ⚙️
**Purpose**: Business logic and database operations

```typescript
// services/workerService.ts
class WorkerService {
  async getAllWorkers(filters?: WorkerSearchFilters): Promise<WorkerProfile[]> {
    try {
      // 1. Build dynamic SQL query
      let query = `SELECT * FROM workers`;
      const params = [];
      
      // 2. Apply business logic (filtering, pagination)
      if (filters?.verified) {
        query += ` WHERE is_verified = $1`;
        params.push(filters.verified);
      }
      
      // 3. Execute database query
      const result = await pool.query(query, params);
      
      // 4. Transform database rows to application objects
      return result.rows.map(row => ({
        id: row.id.toString(),
        businessName: row.business_name,
        // ... other transformations
      }));
    } catch (error) {
      // 5. Handle and throw business-specific errors
      throw new DatabaseError('Failed to fetch workers');
    }
  }
}
```

**Responsibilities**:
- Database queries (SELECT, INSERT, UPDATE, DELETE)
- Business logic and validation
- Data transformation (DB rows → Application objects)
- Transaction management
- Error handling and custom exceptions

---

### **4. Types Layer** 📊
**Purpose**: TypeScript interfaces and type definitions

```typescript
// types/worker.ts
export interface WorkerProfile {
  id: string;
  businessName: string;
  hourlyRate: number;
  isVerified: boolean;
  // ... other properties
}

export interface WorkerRegistrationRequest {
  firstName: string;
  lastName: string;
  email: string;
  // ... other properties
}
```

**Responsibilities**:
- Define data structures
- Ensure type safety across layers
- API contract definitions
- Input/output validation schemas

---

## 🆚 **Modern vs Traditional Patterns**

### **Traditional MVC (2010s)**
```typescript
// models/Worker.ts - Pure database operations
class Worker {
  static async findAll() {
    return await db.query('SELECT * FROM workers');
  }
  
  static async create(data) {
    return await db.query('INSERT INTO workers...', data);
  }
}

// controllers/WorkerController.ts - HTTP + Business logic
class WorkerController {
  static async getWorkers(req, res) {
    // Business logic here (filtering, validation)
    const workers = await Worker.findAll();
    
    // More business logic (transformation, etc.)
    res.json(workers);
  }
}
```

**Problems**:
- ❌ Controllers become too complex
- ❌ Business logic scattered
- ❌ Hard to test business logic
- ❌ Difficult to reuse logic

### **Modern Service Layer (2020s)**
```typescript
// services/WorkerService.ts - Business logic + database
class WorkerService {
  async getAllWorkers(filters) {
    // All business logic in one place
    // Validation, filtering, database queries
    // Data transformation
    return processedWorkers;
  }
}

// controllers/WorkerController.ts - HTTP only
class WorkerController {
  static async getWorkers(req, res) {
    // Simple: extract params, call service, return response
    const filters = req.query;
    const workers = await workerService.getAllWorkers(filters);
    res.json({ data: workers });
  }
}
```

**Advantages**:
- ✅ Clean separation of concerns
- ✅ Easy to test business logic
- ✅ Reusable service methods
- ✅ Controllers stay simple

---

## 💻 **Implementation Examples**

### **Request Flow Example**
```
1. HTTP Request: GET /api/workers?verified=true
   ↓
2. routes/workers.ts: Maps to WorkerController.getWorkers
   ↓
3. controllers/workerController.ts: 
   - Extracts query params: { verified: 'true' }
   - Calls: workerService.getAllWorkers(filters)
   ↓
4. services/workerService.ts:
   - Validates input
   - Builds SQL: "SELECT * FROM workers WHERE is_verified = $1"
   - Executes query with params: [true]
   - Transforms results
   ↓
5. Database: Returns raw rows
   ↓
6. Service: Transforms to WorkerProfile objects
   ↓
7. Controller: Formats HTTP response
   ↓
8. Client: Receives JSON response
```

### **Error Handling Flow**
```
1. Service throws DatabaseError
   ↓
2. Controller catches error
   ↓
3. Controller returns HTTP 500 with error message
   ↓
4. Client receives error response
```

---

## 🎯 **Best Practices**

### **Controller Best Practices**
- ✅ Keep controllers thin (only HTTP handling)
- ✅ Always use try/catch blocks
- ✅ Return consistent response formats
- ✅ Use proper HTTP status codes
- ❌ Don't put business logic in controllers

### **Service Best Practices**
- ✅ Use TypeScript interfaces for parameters
- ✅ Validate input data
- ✅ Use prepared statements for SQL
- ✅ Handle errors gracefully
- ✅ Keep methods focused (single responsibility)

### **Type Safety**
- ✅ Define interfaces for all data structures
- ✅ Use strict TypeScript configuration
- ✅ Return typed promises
- ✅ Validate external input

---

## 🚀 **Why This Architecture?**

### **Scalability**
- Easy to add new features
- Services can be extracted to microservices
- Clear boundaries between layers

### **Maintainability**
- Each layer has single responsibility
- Easy to find and fix bugs
- Clear code organization

### **Testability**
- Services can be unit tested
- Controllers can be integration tested
- Easy to mock dependencies

### **Team Development**
- Different developers can work on different layers
- Clear interfaces between components
- Consistent patterns across the application

---

## 📖 **Related Documentation**
- [Database Fundamentals](./database-fundamentals.md)
- [TypeScript Basics](./typescript-basics.md)
- [API Development](../api/worker-api.md)
- [Learning Journal](./learning-journal.md)

---

*This architecture guide reflects the modern backend development practices implemented in our Contract Network platform as of 2025.*
