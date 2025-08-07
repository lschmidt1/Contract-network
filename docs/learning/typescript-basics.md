# 🎯 TypeScript Basics for JavaScript Developers

## 🎯 Overview
This guide helps JavaScript developers transition to TypeScript step by step. We'll cover the fundamentals and how they apply to our Contract Network project.

## 🔄 JavaScript vs TypeScript

### **JavaScript (What you know)**
```javascript
// JavaScript - No type checking
function addNumbers(a, b) {
  return a + b;
}

const result = addNumbers(5, "hello"); // Returns "5hello" (string)
console.log(result); // Works, but probably not what you wanted!
```

### **TypeScript (What we're learning)**
```typescript
// TypeScript - With type checking
function addNumbers(a: number, b: number): number {
  return a + b;
}

const result = addNumbers(5, "hello"); // ❌ Error: Argument of type 'string' is not assignable to parameter of type 'number'
```

## 🚀 **Key Differences**

| Feature | JavaScript | TypeScript |
|---------|------------|------------|
| **Type Checking** | Runtime only | Compile time + Runtime |
| **IDE Support** | Basic autocomplete | Advanced IntelliSense |
| **Error Detection** | Runtime errors | Compile-time errors |
| **Refactoring** | Manual, error-prone | Safe, automated |
| **Documentation** | Comments/JSDoc | Self-documenting types |

## 📦 **Installation & Setup**

### **Install TypeScript**
```bash
# Global installation
npm install -g typescript

# Project-specific installation
npm install --save-dev typescript

# Verify installation
tsc --version
```

### **Initialize TypeScript in Project**
```bash
# Create tsconfig.json
npx tsc --init

# Or manually create tsconfig.json
```

## 🎯 **TypeScript Configuration (tsconfig.json)**

### **Our Backend Configuration**
```json
{
  "compilerOptions": {
    "target": "ES2020",           // JavaScript version to compile to
    "module": "commonjs",         // Module system (Node.js uses CommonJS)
    "lib": ["ES2020"],           // Available APIs (ES2020 features)
    "outDir": "./dist",          // Where compiled files go
    "rootDir": "./src",          // Source code directory
    "strict": true,              // Enable all strict type checking
    "esModuleInterop": true,     // Better import/export compatibility
    "skipLibCheck": true,        // Skip type checking of declaration files
    "forceConsistentCasingInFileNames": true, // Case-sensitive file names
    "noUnusedLocals": false,     // Don't error on unused variables (for development)
    "noUnusedParameters": false, // Don't error on unused parameters (for development)
    "noPropertyAccessFromIndexSignature": false, // Allow property access
    "noUncheckedIndexedAccess": false, // Allow array access without bounds checking
    "baseUrl": "./src",          // Base directory for module resolution
    "paths": {                   // Path mapping for imports
      "@/*": ["*"],
      "@/controllers/*": ["controllers/*"]
    }
  },
  "include": ["src/**/*"],       // Files to include
  "exclude": ["node_modules", "dist"] // Files to exclude
}
```

### **What Each Option Does:**

#### **`target: "ES2020"`**
- **What it does**: Tells TypeScript what JavaScript version to compile to
- **Why ES2020**: Modern features like optional chaining (`?.`), nullish coalescing (`??`)
- **Example**:
  ```typescript
  // TypeScript code
  const user = data?.user?.name ?? "Anonymous";
  
  // Compiles to ES2020 JavaScript
  const user = (data === null || data === void 0 ? void 0 : data.user) === null || (data === null || data === void 0 ? void 0 : data.user) === void 0 ? void 0 : (data === null || data === void 0 ? void 0 : data.user).name ?? "Anonymous";
  ```

#### **`module: "commonjs"`**
- **What it does**: How modules are handled
- **Why CommonJS**: Node.js standard, works with `require()` and `module.exports`
- **Example**:
  ```typescript
  // TypeScript
  import express from 'express';
  export default app;
  
  // Compiles to CommonJS
  const express = require('express');
  module.exports = app;
  ```

#### **`strict: true`**
- **What it does**: Enables all strict type checking options
- **Why we use it**: Catches more errors, better code quality
- **Includes**:
  - `noImplicitAny`: Must explicitly type everything
  - `strictNullChecks`: `null` and `undefined` are separate types
  - `strictFunctionTypes`: Stricter function parameter checking

## 🎯 **Basic Types**

### **1. Primitive Types**
```typescript
// String
let name: string = "Juan Pérez";
let email: string = "juan@email.com";

// Number
let age: number = 30;
let hourlyRate: number = 1500.50;

// Boolean
let isVerified: boolean = true;
let isAvailable: boolean = false;

// Null and Undefined
let phoneNumber: string | null = null; // Can be string or null
let address: string | undefined = undefined; // Can be string or undefined
```

### **2. Arrays**
```typescript
// Array of strings
let services: string[] = ["electrician", "plumber", "painter"];

// Array of numbers
let rates: number[] = [1500, 2000, 1800];

// Mixed array (not recommended, but possible)
let mixed: (string | number)[] = ["electrician", 1500, "plumber", 2000];

// Better approach - use objects
interface ServiceRate {
  service: string;
  rate: number;
}

let serviceRates: ServiceRate[] = [
  { service: "electrician", rate: 1500 },
  { service: "plumber", rate: 2000 }
];
```

### **3. Objects**
```typescript
// Simple object type
let worker: {
  name: string;
  age: number;
  services: string[];
} = {
  name: "Juan Pérez",
  age: 30,
  services: ["electrician", "plumber"]
};

// Better approach - use interfaces
interface Worker {
  name: string;
  age: number;
  services: string[];
  hourlyRate: number;
  isVerified: boolean;
}

let worker: Worker = {
  name: "Juan Pérez",
  age: 30,
  services: ["electrician", "plumber"],
  hourlyRate: 1500,
  isVerified: true
};
```

## 🏗️ **Interfaces & Types**

### **Interfaces (Recommended for objects)**
```typescript
// Define the shape of a worker
interface Worker {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dni: string; // Argentine ID
  businessName: string;
  description: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  services: ServiceCategory[];
  hourlyRate: number;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Use the interface
function registerWorker(workerData: Worker): void {
  // TypeScript knows exactly what properties workerData has
  console.log(`Registering ${workerData.firstName} ${workerData.lastName}`);
}

// ❌ This would cause an error
const invalidWorker = {
  name: "Juan", // ❌ Property 'name' does not exist on type 'Worker'
  age: 30       // ❌ Property 'age' does not exist on type 'Worker'
};
```

### **Types (For unions, primitives, etc.)**
```typescript
// Union types
type ServiceCategory = "electrician" | "plumber" | "painter" | "gardener";

// Or using enum (alternative approach)
enum ServiceCategory {
  ELECTRICIAN = "electrician",
  PLUMBER = "plumber",
  PAINTER = "painter",
  GARDENER = "gardener"
}

// Function types
type WorkerRegistrationFunction = (worker: Worker) => Promise<Worker>;

// API response types
type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
};
```

## 🔧 **Functions**

### **Function Parameters & Return Types**
```typescript
// Basic function
function calculateTotal(hours: number, rate: number): number {
  return hours * rate;
}

// Arrow function
const calculateTotal = (hours: number, rate: number): number => {
  return hours * rate;
};

// Optional parameters
function createWorker(
  firstName: string,
  lastName: string,
  email: string,
  phone?: string // Optional parameter
): Worker {
  return {
    id: generateId(),
    firstName,
    lastName,
    email,
    phone: phone || "", // Provide default if phone is undefined
    // ... other required properties
  };
}

// Default parameters
function createWorkerWithDefaults(
  firstName: string,
  lastName: string,
  email: string,
  phone: string = "", // Default value
  isVerified: boolean = false // Default value
): Worker {
  return {
    id: generateId(),
    firstName,
    lastName,
    email,
    phone,
    isVerified,
    // ... other properties
  };
}
```

### **Generic Functions**
```typescript
// Generic function that works with any type
function createApiResponse<T>(data: T, success: boolean = true): ApiResponse<T> {
  return {
    success,
    data: success ? data : undefined,
    message: success ? "Success" : "Error"
  };
}

// Usage
const workerResponse = createApiResponse<Worker>(workerData);
const workersResponse = createApiResponse<Worker[]>(workersList);
```

## 🎯 **Real Examples from Our Project**

### **1. Worker Controller**
```typescript
// backend/src/controllers/workerController.ts
import { Request, Response } from 'express';
import { WorkerRegistrationRequest, WorkerProfile } from '../types/worker';

export class WorkerController {
  // Function with explicit types
  static async registerWorker(req: Request, res: Response): Promise<void> {
    try {
      // TypeScript knows req.body should match WorkerRegistrationRequest
      const workerData: WorkerRegistrationRequest = req.body;
      
      // Validate the data (TypeScript helps catch missing properties)
      if (!workerData.firstName || !workerData.email) {
        res.status(400).json({
          success: false,
          error: "Missing required fields"
        });
        return;
      }

      // Create worker profile
      const newWorker: WorkerProfile = {
        id: generateId(),
        ...workerData,
        isVerified: false,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      // Return typed response
      const response: ApiResponse<WorkerProfile> = {
        success: true,
        data: newWorker,
        message: "Worker registered successfully"
      };

      res.status(201).json(response);
    } catch (error) {
      // TypeScript knows error is of type 'unknown'
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      
      res.status(500).json({
        success: false,
        error: errorMessage
      });
    }
  }
}
```

### **2. API Routes with Types**
```typescript
// backend/src/routes/workers.ts
import { Router, Request, Response } from 'express';
import { WorkerController } from '../controllers/workerController';

const router: Router = Router();

// TypeScript ensures we pass the right parameters
router.post('/register', WorkerController.registerWorker);
router.get('/', WorkerController.getWorkers);
router.get('/:id', WorkerController.getWorkerById);

export default router;
```

### **3. Error Handling with Types**
```typescript
// backend/src/types/error.ts
export interface CustomError extends Error {
  statusCode: number;
  isOperational?: boolean;
  code?: string;
}

export class ValidationError extends Error implements CustomError {
  public statusCode: number = 400;
  public isOperational: boolean = true;

  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

// Usage in controller
export class WorkerController {
  static async registerWorker(req: Request, res: Response): Promise<void> {
    try {
      const workerData: WorkerRegistrationRequest = req.body;
      
      // TypeScript ensures we throw the right error type
      if (!workerData.email) {
        throw new ValidationError("Email is required");
      }

      // ... rest of the logic
    } catch (error) {
      // TypeScript helps us handle different error types
      if (error instanceof ValidationError) {
        res.status(error.statusCode).json({
          success: false,
          error: error.message
        });
      } else {
        res.status(500).json({
          success: false,
          error: "Internal server error"
        });
      }
    }
  }
}
```

## 🚀 **Migration Strategy: JavaScript → TypeScript**

### **Step 1: Add TypeScript to existing project**
```bash
# Install TypeScript
npm install --save-dev typescript @types/node

# Create tsconfig.json
npx tsc --init

# Rename .js files to .ts gradually
mv src/index.js src/index.ts
```

### **Step 2: Add types gradually**
```typescript
// Start with 'any' type (temporary)
function addNumbers(a: any, b: any): any {
  return a + b;
}

// Gradually add specific types
function addNumbers(a: number, b: number): number {
  return a + b;
}
```

### **Step 3: Use interfaces for objects**
```typescript
// Before (JavaScript)
function createWorker(data) {
  return {
    id: generateId(),
    ...data,
    createdAt: new Date()
  };
}

// After (TypeScript)
interface WorkerData {
  firstName: string;
  lastName: string;
  email: string;
  // ... other properties
}

function createWorker(data: WorkerData): Worker {
  return {
    id: generateId(),
    ...data,
    createdAt: new Date()
  };
}
```

## 🎯 **Common TypeScript Patterns**

### **1. Type Guards**
```typescript
// Check if something is a specific type
function isWorker(obj: any): obj is Worker {
  return obj && typeof obj.firstName === 'string' && typeof obj.email === 'string';
}

// Usage
function processData(data: unknown) {
  if (isWorker(data)) {
    // TypeScript knows data is Worker here
    console.log(data.firstName); // ✅ Safe
  } else {
    console.log("Not a worker");
  }
}
```

### **2. Optional Chaining & Nullish Coalescing**
```typescript
// Safe property access
const workerName = worker?.firstName ?? "Anonymous";

// Safe function calls
const result = worker?.calculateRate?.(hours) ?? 0;

// Safe array access
const firstService = worker?.services?.[0] ?? "unknown";
```

### **3. Template Literal Types**
```typescript
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
type ApiEndpoint = `/api/workers/${string}`;

type ApiRoute = `${HttpMethod} ${ApiEndpoint}`;

// Usage
const validRoute: ApiRoute = "GET /api/workers/123"; // ✅ Valid
const invalidRoute: ApiRoute = "PATCH /api/workers/123"; // ❌ Error
```

## 🐛 **Common TypeScript Errors & Solutions**

### **1. "Property does not exist on type"**
```typescript
// ❌ Error
const worker = { name: "Juan" };
console.log(worker.firstName); // Property 'firstName' does not exist

// ✅ Solution
interface Worker {
  firstName: string;
  lastName: string;
}

const worker: Worker = { firstName: "Juan", lastName: "Pérez" };
console.log(worker.firstName); // ✅ Works
```

### **2. "Type 'string' is not assignable to type 'number'**
```typescript
// ❌ Error
function addNumbers(a: number, b: number): number {
  return a + b;
}

const result = addNumbers("5", 10); // Argument of type 'string' is not assignable

// ✅ Solution
const result = addNumbers(5, 10); // ✅ Works
// Or convert string to number
const result = addNumbers(parseInt("5"), 10);
```

### **3. "Object is possibly 'null' or 'undefined'**
```typescript
// ❌ Error
function getWorkerName(worker: Worker | null): string {
  return worker.firstName; // Object is possibly 'null'
}

// ✅ Solution
function getWorkerName(worker: Worker | null): string {
  return worker?.firstName ?? "Unknown";
}
```

## 🎯 **Best Practices**

### **1. Use interfaces for object shapes**
```typescript
// ✅ Good
interface Worker {
  firstName: string;
  lastName: string;
  email: string;
}

// ❌ Avoid
type Worker = {
  firstName: string;
  lastName: string;
  email: string;
};
```

### **2. Use descriptive type names**
```typescript
// ✅ Good
interface WorkerRegistrationRequest {
  firstName: string;
  lastName: string;
  email: string;
}

// ❌ Avoid
interface Data {
  firstName: string;
  lastName: string;
  email: string;
}
```

### **3. Use union types for multiple possibilities**
```typescript
// ✅ Good
type ApiResponse<T> = {
  success: true;
  data: T;
} | {
  success: false;
  error: string;
};

// ❌ Avoid
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
```

## 🚀 **Next Steps**

Now that you understand TypeScript basics:

1. **Practice**: Try converting some of your existing JavaScript code to TypeScript
2. **Server-Side Rendering**: We'll learn Next.js App Router with Server Components
3. **Infrastructure**: We'll set up Docker and CI/CD

**Ready to continue?** Let me know when you want to move on to Server-Side Rendering! 🎯 