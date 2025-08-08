# 🎯 **Coding Challenges - Contract Network Platform**

This document contains hands-on coding challenges to test your understanding of the concepts we've covered.

## 📚 **Topics Covered So Far**
- **Backend**: Node.js, Express.js, TypeScript
- **Database**: PostgreSQL, SQL basics, table relationships
- **API Development**: REST endpoints, controllers, routes
- **Database Connection**: pg driver, connection pooling
- **Environment Management**: .env files, configuration
- **TypeScript**: Types, interfaces, error handling

---

## 🏆 **Challenge 1: Database Service Layer** ⭐⭐⭐
**Difficulty**: Intermediate  
**Time**: 15-20 minutes  
**Topics**: TypeScript, PostgreSQL, Error Handling

### **Your Task**
Create a `WorkerService` class that handles all database operations for workers. This will replace our mock data.

### **Requirements**
1. Create `backend/src/services/workerService.ts`
2. Implement these methods:
   - `getAllWorkers()` - Get all workers with their services
   - `getWorkerById(id: number)` - Get specific worker details
   - `createWorker(workerData)` - Add new worker to database
   - `getWorkersByService(serviceId: number)` - Filter workers by service

### **Specifications**
```typescript
// Expected interface (you can modify if needed)
interface WorkerServiceInterface {
  getAllWorkers(): Promise<WorkerProfile[]>;
  getWorkerById(id: number): Promise<WorkerProfile | null>;
  createWorker(data: WorkerRegistrationRequest): Promise<WorkerProfile>;
  getWorkersByService(serviceId: number): Promise<WorkerProfile[]>;
}
```

### **SQL Queries You'll Need**
- JOIN workers with worker_services and services
- Use prepared statements for security
- Handle database errors gracefully
- Return proper TypeScript types

### **Hints**
- Import our database pool from `../config/database`
- Use `pool.query()` for database operations
- Remember to handle both success and error cases
- Use the types from `../types/worker.ts`

---

## 🏆 **Challenge 2: API Endpoint Testing** ⭐⭐
**Difficulty**: Beginner-Intermediate  
**Time**: 10-15 minutes  
**Topics**: cURL, API Testing, Database Queries

### **Your Task**
Write 5 different API test commands and predict their outputs.

### **Requirements**
1. Test the `/health` endpoint
2. Test getting all workers
3. Test getting a specific worker (worker ID 1)
4. Test getting workers by service
5. Test an invalid endpoint (404 case)

### **Format**
```bash
# Test 1: Health Check
curl -X GET http://localhost:3001/health
# Expected output: [Your prediction here]

# Test 2: Get All Workers
# [Your command here]
# Expected output: [Your prediction]
```

---

## 🏆 **Challenge 3: SQL Query Writing** ⭐⭐⭐⭐
**Difficulty**: Advanced  
**Time**: 20-25 minutes  
**Topics**: SQL, Joins, Aggregations, Subqueries

### **Your Task**
Write complex SQL queries for worker platform analytics.

### **Requirements**
Write SQL queries for these business questions:

1. **Top Rated Workers**: Get workers with average rating > 4.0
2. **Service Popularity**: Count how many workers offer each service
3. **Worker Revenue Estimate**: Calculate potential monthly revenue per worker (hourly_rate × 160 hours)
4. **Detailed Worker Cards**: Get worker info with service names and review count
5. **Database Health Check**: Verify all foreign key relationships are valid

### **Example Format**
```sql
-- Query 1: Top Rated Workers
-- Your SQL here

-- Query 2: Service Popularity  
-- Your SQL here
```

---

## 🏆 **Challenge 4: TypeScript Error Fixing** ⭐⭐
**Difficulty**: Intermediate  
**Time**: 10 minutes  
**Topics**: TypeScript, Debugging, Type Safety

### **Your Task**
Here's some broken TypeScript code. Find and fix all the errors:

```typescript
// BROKEN CODE - FIX THE ERRORS
import pool from '../config/database';
import { WorkerProfile } from '../types/worker';

class WorkerService {
  async getAllWorkers(): WorkerProfile[] {
    const query = 'SELECT * FROM workers';
    const result = await pool.query(query);
    return result.rows;
  }

  async getWorkerById(id: string): Promise<WorkerProfile> {
    const query = 'SELECT * FROM workers WHERE id = ' + id;
    const result = await pool.query(query);
    return result.rows[0];
  }

  async createWorker(data: any): WorkerProfile {
    const query = `INSERT INTO workers (first_name, last_name) 
                   VALUES (${data.firstName}, ${data.lastName}) RETURNING *`;
    const result = await pool.query(query);
    return result.rows[0];
  }
}
```

### **Find These Error Types**
- Missing return type annotations
- SQL injection vulnerabilities  
- Missing null checks
- Type mismatches
- Async/await issues

---

## 🎯 **How to Submit**

1. **Write your solutions** in new files in the backend
2. **Test your code** by running it
3. **Share your results** - what worked, what didn't?
4. **Ask questions** about anything confusing

## 📊 **Challenge Difficulty Guide**
- ⭐ **Beginner**: Basic syntax, following examples
- ⭐⭐ **Intermediate**: Combining concepts, some problem-solving
- ⭐⭐⭐ **Advanced**: Complex logic, multiple concepts
- ⭐⭐⭐⭐ **Expert**: Real-world scenarios, optimization

---

**Ready to start? Pick a challenge that matches your comfort level!** 🚀
