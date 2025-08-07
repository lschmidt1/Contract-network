# 🚀 Complete Guide to Promises in JavaScript/TypeScript

## 🎯 Overview
Promises are a fundamental concept in modern JavaScript that handle asynchronous operations. They represent a value that may not be available immediately but will be resolved at some point in the future.

## 🔄 **What is a Promise?**

A Promise is like a **contract** that says: "I promise to give you a result later, either success or failure."

```javascript
// Promise states
const promise = new Promise((resolve, reject) => {
  // Pending: Promise is working
  // Resolved: Success (resolve called)
  // Rejected: Failure (reject called)
});
```

## 🎯 **Promise States**

### **1. Pending** - Promise is working
### **2. Fulfilled** - Promise succeeded
### **3. Rejected** - Promise failed

```javascript
// Visual representation
Promise
├── Pending (initial state)
├── Fulfilled (resolve called)
└── Rejected (reject called)
```

## 🚀 **Basic Promise Examples**

### **Simple Promise**
```javascript
// Create a promise
const myPromise = new Promise((resolve, reject) => {
  // Simulate async work
  setTimeout(() => {
    const randomNumber = Math.random();
    
    if (randomNumber > 0.5) {
      resolve(`Success! Number: ${randomNumber}`);
    } else {
      reject(`Failed! Number: ${randomNumber}`);
    }
  }, 1000);
});

// Use the promise
myPromise
  .then(result => console.log('Success:', result))
  .catch(error => console.log('Error:', error));
```

### **Promise with TypeScript**
```typescript
// Typed promise
const fetchWorker = (id: string): Promise<Worker> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 'valid-id') {
        const worker: Worker = {
          id: 'valid-id',
          firstName: 'Juan',
          lastName: 'Pérez',
          email: 'juan@email.com'
        };
        resolve(worker);
      } else {
        reject(new Error('Worker not found'));
      }
    }, 1000);
  });
};
```

## 🔄 **Promise Methods**

### **1. .then() - Handle Success**
```javascript
fetchWorker('123')
  .then(worker => {
    console.log('Worker found:', worker.firstName);
    return worker; // Pass to next .then()
  })
  .then(worker => {
    console.log('Processing worker:', worker.lastName);
  });
```

### **2. .catch() - Handle Errors**
```javascript
fetchWorker('invalid-id')
  .then(worker => {
    console.log('Worker found:', worker);
  })
  .catch(error => {
    console.error('Error fetching worker:', error.message);
  });
```

### **3. .finally() - Always Execute**
```javascript
fetchWorker('123')
  .then(worker => console.log('Success:', worker))
  .catch(error => console.error('Error:', error))
  .finally(() => {
    console.log('Promise completed (success or failure)');
  });
```

## 🎯 **Real Examples from Your Project**

### **Backend API Controller**
```typescript
// backend/src/controllers/workerController.ts
export class WorkerController {
  static async registerWorker(req: Request, res: Response): Promise<void> {
    try {
      // This returns a Promise
      const workerData: WorkerRegistrationRequest = req.body;
      
      // Validate data (synchronous)
      if (!workerData.email) {
        throw new Error('Email is required');
      }
      
      // Save to database (asynchronous - returns Promise)
      const savedWorker = await this.saveWorkerToDatabase(workerData);
      
      // Send response
      res.status(201).json({
        success: true,
        data: savedWorker
      });
    } catch (error) {
      // Handle any errors (Promise rejections)
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
  
  private static async saveWorkerToDatabase(workerData: WorkerRegistrationRequest): Promise<Worker> {
    return new Promise((resolve, reject) => {
      // Simulate database operation
      setTimeout(() => {
        try {
          const worker: Worker = {
            id: generateId(),
            ...workerData,
            createdAt: new Date(),
            updatedAt: new Date()
          };
          resolve(worker);
        } catch (error) {
          reject(error);
        }
      }, 500);
    });
  }
}
```

### **Database Operations**
```typescript
// backend/src/services/workerService.ts
export class WorkerService {
  static async findWorkerById(id: string): Promise<Worker | null> {
    return new Promise((resolve, reject) => {
      // Simulate database query
      setTimeout(() => {
        if (id === 'existing-id') {
          resolve({
            id: 'existing-id',
            firstName: 'María',
            lastName: 'González',
            email: 'maria@email.com'
          });
        } else {
          resolve(null); // Worker not found
        }
      }, 200);
    });
  }
  
  static async saveWorker(worker: Worker): Promise<Worker> {
    return new Promise((resolve, reject) => {
      // Simulate database save
      setTimeout(() => {
        if (worker.email.includes('@')) {
          resolve({ ...worker, id: generateId() });
        } else {
          reject(new Error('Invalid email format'));
        }
      }, 300);
    });
  }
}
```

## 🔄 **Promise Chaining**

### **Sequential Operations**
```typescript
// Chain multiple async operations
async function processWorkerRegistration(workerData: WorkerRegistrationRequest): Promise<Worker> {
  try {
    // Step 1: Validate worker data
    const validatedData = await validateWorkerData(workerData);
    
    // Step 2: Check if email already exists
    const existingWorker = await WorkerService.findWorkerByEmail(validatedData.email);
    if (existingWorker) {
      throw new Error('Email already registered');
    }
    
    // Step 3: Save worker to database
    const savedWorker = await WorkerService.saveWorker(validatedData);
    
    // Step 4: Send welcome email
    await sendWelcomeEmail(savedWorker.email);
    
    return savedWorker;
  } catch (error) {
    throw error; // Re-throw to be handled by caller
  }
}
```

### **Promise Chain with Error Handling**
```typescript
// Using .then() and .catch() chains
function processWorkerRegistrationChain(workerData: WorkerRegistrationRequest): Promise<Worker> {
  return validateWorkerData(workerData)
    .then(validatedData => {
      console.log('Data validated');
      return WorkerService.findWorkerByEmail(validatedData.email);
    })
    .then(existingWorker => {
      if (existingWorker) {
        throw new Error('Email already registered');
      }
      console.log('Email is unique');
      return workerData;
    })
    .then(data => WorkerService.saveWorker(data))
    .then(savedWorker => {
      console.log('Worker saved');
      return sendWelcomeEmail(savedWorker.email);
    })
    .then(() => {
      console.log('Welcome email sent');
      return savedWorker;
    })
    .catch(error => {
      console.error('Registration failed:', error.message);
      throw error;
    });
}
```

## 🚀 **Promise.all() - Parallel Execution**

### **Multiple Promises at Once**
```typescript
// Execute multiple promises simultaneously
async function fetchMultipleWorkers(workerIds: string[]): Promise<Worker[]> {
  try {
    // All promises run at the same time
    const workerPromises = workerIds.map(id => WorkerService.findWorkerById(id));
    const workers = await Promise.all(workerPromises);
    
    // Filter out null results (workers not found)
    return workers.filter(worker => worker !== null) as Worker[];
  } catch (error) {
    console.error('Error fetching workers:', error);
    throw error;
  }
}

// Usage
const workerIds = ['worker-1', 'worker-2', 'worker-3'];
const workers = await fetchMultipleWorkers(workerIds);
console.log(`Found ${workers.length} workers`);
```

### **Promise.all() with Error Handling**
```typescript
// Promise.all() fails if ANY promise fails
async function fetchWorkersWithFallback(workerIds: string[]): Promise<Worker[]> {
  try {
    const workers = await Promise.all(
      workerIds.map(id => WorkerService.findWorkerById(id))
    );
    return workers.filter(worker => worker !== null) as Worker[];
  } catch (error) {
    console.error('One or more workers failed to load:', error);
    // Return empty array as fallback
    return [];
  }
}
```

## 🎯 **Promise.allSettled() - Handle All Results**

### **ES2020 Feature - Better Error Handling**
```typescript
// Promise.allSettled() waits for ALL promises to complete
async function fetchWorkersWithResults(workerIds: string[]): Promise<{
  successful: Worker[];
  failed: string[];
}> {
  const promises = workerIds.map(async (id) => {
    try {
      const worker = await WorkerService.findWorkerById(id);
      return { id, worker, success: true };
    } catch (error) {
      return { id, error: error.message, success: false };
    }
  });

  const results = await Promise.allSettled(promises);
  
  const successful: Worker[] = [];
  const failed: string[] = [];

  results.forEach(result => {
    if (result.status === 'fulfilled') {
      if (result.value.success) {
        successful.push(result.value.worker);
      } else {
        failed.push(`${result.value.id}: ${result.value.error}`);
      }
    } else {
      failed.push(`Unknown error for worker`);
    }
  });

  return { successful, failed };
}

// Usage
const { successful, failed } = await fetchWorkersWithResults(['worker-1', 'worker-2']);
console.log(`Successfully loaded ${successful.length} workers`);
console.log(`Failed to load ${failed.length} workers:`, failed);
```

## 🔄 **Promise.race() - First to Complete**

### **Timeout Pattern**
```typescript
// Race between actual operation and timeout
async function fetchWorkerWithTimeout(id: string, timeoutMs: number = 5000): Promise<Worker> {
  const workerPromise = WorkerService.findWorkerById(id);
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error('Request timeout')), timeoutMs);
  });

  try {
    const worker = await Promise.race([workerPromise, timeoutPromise]);
    return worker;
  } catch (error) {
    throw new Error(`Failed to fetch worker: ${error.message}`);
  }
}

// Usage
try {
  const worker = await fetchWorkerWithTimeout('worker-123', 3000);
  console.log('Worker found:', worker.firstName);
} catch (error) {
  console.error('Timeout or error:', error.message);
}
```

## 🎯 **Async/Await vs Promises**

### **Async/Await (Modern, Cleaner)**
```typescript
async function modernWorkerRegistration(workerData: WorkerRegistrationRequest): Promise<Worker> {
  try {
    // Validate data
    const validatedData = await validateWorkerData(workerData);
    
    // Check for existing worker
    const existingWorker = await WorkerService.findWorkerByEmail(validatedData.email);
    if (existingWorker) {
      throw new Error('Email already registered');
    }
    
    // Save worker
    const savedWorker = await WorkerService.saveWorker(validatedData);
    
    // Send notification
    await sendWelcomeEmail(savedWorker.email);
    
    return savedWorker;
  } catch (error) {
    console.error('Registration failed:', error.message);
    throw error;
  }
}
```

### **Promise Chains (Traditional)**
```typescript
function traditionalWorkerRegistration(workerData: WorkerRegistrationRequest): Promise<Worker> {
  return validateWorkerData(workerData)
    .then(validatedData => {
      return WorkerService.findWorkerByEmail(validatedData.email)
        .then(existingWorker => {
          if (existingWorker) {
            throw new Error('Email already registered');
          }
          return validatedData;
        });
    })
    .then(data => WorkerService.saveWorker(data))
    .then(savedWorker => {
      return sendWelcomeEmail(savedWorker.email)
        .then(() => savedWorker);
    })
    .catch(error => {
      console.error('Registration failed:', error.message);
      throw error;
    });
}
```

## 🚀 **Advanced Promise Patterns**

### **1. Retry Pattern**
```typescript
async function fetchWorkerWithRetry(id: string, maxRetries: number = 3): Promise<Worker> {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const worker = await WorkerService.findWorkerById(id);
      if (worker) {
        return worker;
      }
      throw new Error('Worker not found');
    } catch (error) {
      if (attempt === maxRetries) {
        throw new Error(`Failed to fetch worker after ${maxRetries} attempts: ${error.message}`);
      }
      console.log(`Attempt ${attempt} failed, retrying...`);
      await new Promise(resolve => setTimeout(resolve, 1000 * attempt)); // Exponential backoff
    }
  }
  throw new Error('Unexpected error in retry loop');
}
```

### **2. Cache Pattern**
```typescript
class WorkerCache {
  private cache = new Map<string, { worker: Worker; timestamp: number }>();
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  async getWorker(id: string): Promise<Worker | null> {
    const cached = this.cache.get(id);
    
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      console.log('Returning cached worker');
      return cached.worker;
    }

    try {
      const worker = await WorkerService.findWorkerById(id);
      if (worker) {
        this.cache.set(id, { worker, timestamp: Date.now() });
      }
      return worker;
    } catch (error) {
      console.error('Error fetching worker:', error);
      return null;
    }
  }

  clearCache(): void {
    this.cache.clear();
  }
}
```

### **3. Queue Pattern**
```typescript
class WorkerProcessingQueue {
  private queue: Array<() => Promise<void>> = [];
  private processing = false;

  async addToQueue(workerId: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.queue.push(async () => {
        try {
          await this.processWorker(workerId);
          resolve();
        } catch (error) {
          reject(error);
        }
      });

      if (!this.processing) {
        this.processQueue();
      }
    });
  }

  private async processQueue(): Promise<void> {
    this.processing = true;
    
    while (this.queue.length > 0) {
      const task = this.queue.shift();
      if (task) {
        await task();
      }
    }
    
    this.processing = false;
  }

  private async processWorker(workerId: string): Promise<void> {
    console.log(`Processing worker ${workerId}`);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate work
    console.log(`Completed processing worker ${workerId}`);
  }
}
```

## 🎯 **Common Promise Anti-Patterns**

### **❌ Don't Do This**
```typescript
// Anti-pattern 1: Promise constructor anti-pattern
function badPromiseExample(): Promise<string> {
  return new Promise((resolve, reject) => {
    // Don't wrap synchronous operations in Promise constructor
    const result = someSynchronousFunction();
    resolve(result);
  });
}

// Anti-pattern 2: Forgetting to return promises
async function badAsyncFunction(): Promise<void> {
  const worker = await WorkerService.findWorkerById('123');
  console.log(worker); // Missing return
}

// Anti-pattern 3: Not handling errors
async function badErrorHandling(): Promise<void> {
  const worker = await WorkerService.findWorkerById('123');
  // No try/catch - errors will crash the application
}
```

### **✅ Do This Instead**
```typescript
// Good pattern 1: Use Promise.resolve() for synchronous operations
function goodPromiseExample(): Promise<string> {
  return Promise.resolve(someSynchronousFunction());
}

// Good pattern 2: Proper async/await with error handling
async function goodAsyncFunction(): Promise<Worker | null> {
  try {
    const worker = await WorkerService.findWorkerById('123');
    return worker;
  } catch (error) {
    console.error('Error fetching worker:', error);
    return null;
  }
}

// Good pattern 3: Proper error handling
async function goodErrorHandling(): Promise<void> {
  try {
    const worker = await WorkerService.findWorkerById('123');
    console.log('Worker found:', worker);
  } catch (error) {
    console.error('Failed to fetch worker:', error.message);
    // Handle error appropriately
  }
}
```

## 🚀 **Testing Promises**

### **Jest Testing Examples**
```typescript
// Test successful promise
describe('WorkerService', () => {
  test('should fetch worker successfully', async () => {
    const worker = await WorkerService.findWorkerById('valid-id');
    expect(worker).toBeDefined();
    expect(worker?.firstName).toBe('María');
  });

  test('should handle worker not found', async () => {
    const worker = await WorkerService.findWorkerById('invalid-id');
    expect(worker).toBeNull();
  });

  test('should handle database errors', async () => {
    // Mock database error
    jest.spyOn(WorkerService, 'findWorkerById').mockRejectedValue(new Error('Database error'));
    
    await expect(WorkerService.findWorkerById('any-id')).rejects.toThrow('Database error');
  });
});
```

## 🎯 **Summary**

**Promises are essential for:**
- ✅ **Asynchronous operations** (API calls, database queries)
- ✅ **Error handling** in async code
- ✅ **Parallel execution** with `Promise.all()`
- ✅ **Race conditions** with `Promise.race()`
- ✅ **Modern async/await** syntax
- ✅ **Better user experience** (non-blocking operations)

**Key Takeaways:**
1. **Promises represent future values**
2. **Use async/await for cleaner code**
3. **Always handle errors with try/catch**
4. **Promise.all() for parallel operations**
5. **Promise.allSettled() for better error handling**
6. **Avoid Promise constructor anti-patterns**

**Ready to practice?** Try implementing some of these patterns in your Contract Network project! 🎯 