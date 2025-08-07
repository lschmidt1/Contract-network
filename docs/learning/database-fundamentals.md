# 🗄️ Database Fundamentals - From SQL to Prisma

## 🎯 Overview
This guide teaches database concepts from scratch, starting with SQL basics and progressing to modern database tools like PostgreSQL and Prisma ORM.

## 📚 **What is a Database?**

### **Database = Digital Filing Cabinet**
Think of a database as a **smart, organized filing cabinet**:
- **Tables** = Drawers (workers, services, reviews)
- **Rows** = Files in each drawer (individual records)
- **Columns** = Information on each file (name, email, services)

### **Why Use a Database?**
- ✅ **Organized** - Data is structured and searchable
- ✅ **Reliable** - Data integrity and consistency
- ✅ **Scalable** - Can handle millions of records
- ✅ **Secure** - Access control and backup systems
- ✅ **Fast** - Optimized for quick data retrieval

## 🔤 **SQL Basics - The Language of Databases**

### **SQL = Structured Query Language**
SQL is how we **talk to databases**. It's like learning a new language:

```sql
-- This is SQL - we're asking the database for information
SELECT name, email FROM workers WHERE city = 'Buenos Aires';
```

### **Basic SQL Commands**

#### **1. SELECT - Getting Data**
```sql
-- Get all workers
SELECT * FROM workers;

-- Get specific fields
SELECT first_name, last_name, email FROM workers;

-- Get workers from Buenos Aires
SELECT * FROM workers WHERE city = 'Buenos Aires';

-- Get workers with hourly rate > 1000
SELECT * FROM workers WHERE hourly_rate > 1000;
```

#### **2. INSERT - Adding Data**
```sql
-- Add a new worker
INSERT INTO workers (first_name, last_name, email, phone, hourly_rate)
VALUES ('Juan', 'Pérez', 'juan@email.com', '+54 11 1234-5678', 1500.00);
```

#### **3. UPDATE - Modifying Data**
```sql
-- Update a worker's hourly rate
UPDATE workers 
SET hourly_rate = 1600.00 
WHERE email = 'juan@email.com';
```

#### **4. DELETE - Removing Data**
```sql
-- Delete a worker (be careful!)
DELETE FROM workers WHERE email = 'juan@email.com';
```

## 🏗️ **Database Design - Planning Our Structure**

### **Our Worker Platform Database**

Let's design our database step by step. We need to store information about:
- **Workers** (electricians, plumbers, etc.)
- **Services** (what they offer)
- **Reviews** (customer feedback)
- **Bookings** (appointments)

### **1. Workers Table (Main Table)**
```sql
CREATE TABLE workers (
  id SERIAL PRIMARY KEY,           -- Unique identifier (1, 2, 3...)
  first_name VARCHAR(50) NOT NULL, -- Worker's first name
  last_name VARCHAR(50) NOT NULL,  -- Worker's last name
  email VARCHAR(100) UNIQUE,       -- Email (must be unique)
  phone VARCHAR(20),               -- Phone number
  dni VARCHAR(20) UNIQUE,          -- Argentine ID (unique)
  business_name VARCHAR(100),       -- Business name
  description TEXT,                -- Worker description
  address TEXT,                    -- Full address
  city VARCHAR(50),                -- City
  province VARCHAR(50),            -- Province
  postal_code VARCHAR(10),         -- Postal code
  hourly_rate DECIMAL(10,2),       -- Hourly rate (1500.50)
  is_verified BOOLEAN DEFAULT false, -- Verification status
  created_at TIMESTAMP DEFAULT NOW(), -- When record was created
  updated_at TIMESTAMP DEFAULT NOW()  -- When record was updated
);
```

### **2. Services Table**
```sql
CREATE TABLE services (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL,       -- Service name (Electrician, Plumber)
  description TEXT,                -- Service description
  category VARCHAR(50),            -- Category (Home, Office, Industrial)
  created_at TIMESTAMP DEFAULT NOW()
);
```

### **3. Worker Services (Connection Table)**
```sql
CREATE TABLE worker_services (
  id SERIAL PRIMARY KEY,
  worker_id INTEGER REFERENCES workers(id), -- Links to workers table
  service_id INTEGER REFERENCES services(id), -- Links to services table
  created_at TIMESTAMP DEFAULT NOW()
);
```

### **4. Reviews Table**
```sql
CREATE TABLE reviews (
  id SERIAL PRIMARY KEY,
  worker_id INTEGER REFERENCES workers(id), -- Which worker
  customer_name VARCHAR(100) NOT NULL,     -- Customer name
  rating INTEGER CHECK (rating >= 1 AND rating <= 5), -- 1-5 stars
  comment TEXT,                            -- Review text
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 📊 **Data Types Explained**

### **Numeric Types**
- `SERIAL` = Auto-incrementing number (1, 2, 3, 4...)
- `INTEGER` = Whole numbers (-2147483648 to 2147483647)
- `DECIMAL(10,2)` = Decimal numbers (10 total digits, 2 after decimal)

### **Text Types**
- `VARCHAR(50)` = Variable-length text, max 50 characters
- `TEXT` = Unlimited text
- `CHAR(10)` = Fixed-length text, exactly 10 characters

### **Date/Time Types**
- `TIMESTAMP` = Date and time (2024-01-15 14:30:25)
- `DATE` = Just date (2024-01-15)
- `TIME` = Just time (14:30:25)

### **Other Types**
- `BOOLEAN` = True/False values
- `JSON` = Structured data (like JavaScript objects)

## 🔒 **Constraints - Data Rules**

### **PRIMARY KEY**
- **What it does**: Makes a column the unique identifier
- **Example**: `id SERIAL PRIMARY KEY`
- **Why**: Every table needs a unique way to identify each row

### **NOT NULL**
- **What it does**: Column cannot be empty
- **Example**: `first_name VARCHAR(50) NOT NULL`
- **Why**: Some information is required (every worker needs a name)

### **UNIQUE**
- **What it does**: No two rows can have the same value
- **Example**: `email VARCHAR(100) UNIQUE`
- **Why**: Email addresses should be unique (one per worker)

### **DEFAULT**
- **What it does**: Value if none is provided
- **Example**: `is_verified BOOLEAN DEFAULT false`
- **Why**: New workers start as unverified

### **CHECK**
- **What it does**: Custom validation rule
- **Example**: `rating INTEGER CHECK (rating >= 1 AND rating <= 5)`
- **Why**: Ratings should be between 1 and 5 stars

## 🔗 **Relationships - Connecting Tables**

### **Foreign Keys**
Foreign keys connect tables together:

```sql
-- In worker_services table
worker_id INTEGER REFERENCES workers(id)
```

**What this means:**
- `worker_id` in `worker_services` table
- `REFERENCES workers(id)` = Must exist in workers table
- **Example**: Worker service record must link to a real worker

### **Types of Relationships**

#### **1. One-to-Many**
- **Example**: One worker can have many reviews
- **How**: `reviews` table has `worker_id` that references `workers.id`

#### **2. Many-to-Many**
- **Example**: Many workers can offer many services
- **How**: `worker_services` table connects `workers` and `services`

#### **3. One-to-One**
- **Example**: One worker has one profile picture
- **How**: Profile picture table references worker ID

## 🎯 **Real Examples for Our Project**

### **Sample Data**

#### **Workers Table**
```sql
INSERT INTO workers (first_name, last_name, email, phone, business_name, hourly_rate) VALUES
('Juan', 'Pérez', 'juan@email.com', '+54 11 1234-5678', 'Juan Electricidad', 1500.00),
('María', 'González', 'maria@email.com', '+54 11 8765-4321', 'María Plomería', 1800.00),
('Carlos', 'López', 'carlos@email.com', '+54 11 5555-1234', 'Carlos Albañilería', 1200.00);
```

#### **Services Table**
```sql
INSERT INTO services (name, description, category) VALUES
('Electrician', 'Electrical installations and repairs', 'Home'),
('Plumber', 'Plumbing installations and repairs', 'Home'),
('Painter', 'Interior and exterior painting', 'Home'),
('Gardener', 'Landscaping and garden maintenance', 'Outdoor');
```

#### **Worker Services (Connections)**
```sql
INSERT INTO worker_services (worker_id, service_id) VALUES
(1, 1), -- Juan is an Electrician
(2, 2), -- María is a Plumber
(3, 3); -- Carlos is a Painter
```

### **Querying Examples**

#### **Get All Electricians**
```sql
SELECT w.first_name, w.last_name, w.hourly_rate
FROM workers w
JOIN worker_services ws ON w.id = ws.worker_id
JOIN services s ON ws.service_id = s.id
WHERE s.name = 'Electrician';
```

#### **Get Workers with Reviews**
```sql
SELECT w.first_name, w.last_name, AVG(r.rating) as average_rating
FROM workers w
LEFT JOIN reviews r ON w.id = r.worker_id
GROUP BY w.id, w.first_name, w.last_name;
```

## 🚀 **Next Steps**

Now that we understand SQL basics, we'll learn:

1. **PostgreSQL Installation** - Setting up the database
2. **Prisma ORM** - Modern database tooling
3. **TypeScript Integration** - Type-safe database operations
4. **Backend Integration** - Connecting our API to the database

## 🤔 **Questions to Check Understanding**

1. **Do you understand the table structure?** (workers, services, reviews)
2. **Do you understand data types?** (VARCHAR, INTEGER, BOOLEAN, etc.)
3. **Do you understand constraints?** (PRIMARY KEY, NOT NULL, UNIQUE)
4. **Do you understand relationships?** (Foreign keys connecting tables)

**Ready to move to PostgreSQL setup, or should I explain any of these concepts more?**

---

**This guide will be updated as we progress through database setup and Prisma integration! 🗄️** 