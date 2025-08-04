# 👷 Worker Registration System

This document explains the complete worker registration system for our Argentina-based platform.

## 🎯 What is Worker Registration?

**Worker Registration** is the process where service providers (electricians, plumbers, etc.) create accounts and profiles on our platform to offer their services to clients.

### Real-World Example:
```
Juan (Electrician) → Registers on platform → Clients can find and hire Juan
```

## 🏗️ System Architecture

### 1. **User Types**
```
┌─────────────────┐    ┌─────────────────┐
│   WORKERS       │    │    CLIENTS      │
│                 │    │                 │
│ • Electricians  │    │ • Homeowners    │
│ • Plumbers      │    │ • Businesses    │
│ • Painters      │    │ • Property Mgrs │
│ • Gardeners     │    │ • Real Estate   │
│ • Cleaners      │    │ • Construction  │
└─────────────────┘    └─────────────────┘
```

### 2. **Registration Flow**
```
1. Worker visits platform
2. Chooses "Register as Worker"
3. Fills out profile information
4. Uploads documents (ID, certifications)
5. Selects service categories
6. Sets availability and rates
7. Account gets verified
8. Worker can receive job requests
```

## 📊 Database Schema (Workers)

### Core Worker Table
```sql
CREATE TABLE workers (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  business_name VARCHAR(255),
  description TEXT,
  phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  province VARCHAR(100),
  postal_code VARCHAR(10),
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  hourly_rate DECIMAL(10,2),
  is_verified BOOLEAN DEFAULT false,
  is_available BOOLEAN DEFAULT true,
  rating DECIMAL(3,2),
  total_reviews INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Service Categories
```sql
CREATE TABLE worker_services (
  id UUID PRIMARY KEY,
  worker_id UUID REFERENCES workers(id),
  category_id UUID REFERENCES service_categories(id),
  experience_years INTEGER,
  certification_url VARCHAR(500),
  is_verified BOOLEAN DEFAULT false
);
```

## 🎨 User Interface Flow

### 1. **Registration Form**
```typescript
interface WorkerRegistration {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dni: string; // Argentine ID
  
  // Business Information
  businessName: string;
  description: string;
  
  // Location
  address: string;
  city: string;
  province: string;
  postalCode: string;
  
  // Services
  services: ServiceCategory[];
  hourlyRate: number;
  
  // Documents
  idDocument: File;
  certifications: File[];
  
  // Availability
  availability: AvailabilitySchedule;
}
```

### 2. **Service Categories (Argentina)**
```typescript
enum ServiceCategory {
  // Construction & Repairs
  ELECTRICIAN = "electrician",           // Electricista
  PLUMBER = "plumber",                   // Plomero
  CARPENTER = "carpenter",               // Carpintero
  PAINTER = "painter",                   // Pintor
  MASON = "mason",                       // Albañil
  
  // Home Services
  CLEANING = "cleaning",                 // Limpieza
  GARDENING = "gardening",               // Jardinería
  APPLIANCE_REPAIR = "appliance_repair", // Reparación de electrodomésticos
  
  // Specialized
  AIR_CONDITIONING = "air_conditioning", // Aire acondicionado
  SECURITY = "security",                 // Seguridad
  MOVING = "moving"                      // Mudanzas
}
```

## 🔐 Verification Process

### 1. **Document Verification**
- **DNI (Argentine ID)** - Required for all workers
- **Professional Certifications** - Electricians, plumbers
- **Business Registration** - For registered businesses
- **Insurance Documents** - For certain services

### 2. **Background Checks**
- **Criminal Record Check** - Optional but recommended
- **Reference Verification** - Previous clients
- **Skills Assessment** - Technical evaluation

### 3. **Verification Levels**
```typescript
enum VerificationLevel {
  PENDING = "pending",      // Just registered
  BASIC = "basic",          // ID verified
  VERIFIED = "verified",    // Documents checked
  PREMIUM = "premium"       // Background check passed
}
```

## 💰 Pricing & Payment

### 1. **Rate Structure**
```typescript
interface WorkerRates {
  hourlyRate: number;           // Base hourly rate
  serviceRates: {               // Per-service rates
    [serviceId: string]: number;
  };
  minimumHours: number;         // Minimum booking time
  travelFee: number;            // Travel cost
  emergencyFee: number;         // After-hours fee
}
```

### 2. **Payment Methods (Argentina)**
- **MercadoPago** - Most popular
- **Cash** - Traditional
- **Bank Transfer** - Direct deposit
- **Credit/Debit Cards** - Through platform

## 📱 Mobile-First Design

### 1. **Responsive Registration**
```typescript
// Progressive form steps
const registrationSteps = [
  "personal-info",      // Name, email, phone
  "business-details",    // Business name, description
  "services",           // Select service categories
  "location",           // Address, service area
  "pricing",            // Set rates
  "documents",          // Upload ID, certifications
  "verification"        // Review and submit
];
```

### 2. **Argentina-Specific Features**
- **Spanish Language** - Primary language
- **Argentine Phone Format** - +54 9 11 XXXX-XXXX
- **Local Address Format** - Street, number, floor, apartment
- **Argentine Peso (ARS)** - Currency display
- **Local Time Zone** - Argentina Standard Time

## 🔍 Search & Discovery

### 1. **Search Filters**
```typescript
interface WorkerSearch {
  service: ServiceCategory;
  location: {
    city: string;
    province: string;
    radius: number; // km
  };
  priceRange: {
    min: number;
    max: number;
  };
  availability: {
    date: Date;
    time: string;
  };
  rating: number;
  verified: boolean;
}
```

### 2. **Location-Based Search**
- **GPS Integration** - Find nearby workers
- **Service Area** - Workers define their coverage
- **Travel Fees** - Based on distance

## ⭐ Rating & Review System

### 1. **Review Structure**
```typescript
interface WorkerReview {
  id: string;
  workerId: string;
  clientId: string;
  jobId: string;
  rating: number; // 1-5 stars
  comment: string;
  categories: {
    punctuality: number;
    quality: number;
    communication: number;
    value: number;
  };
  photos: string[]; // Job photos
  createdAt: Date;
}
```

### 2. **Rating Calculation**
```typescript
// Weighted average rating
const calculateRating = (reviews: Review[]) => {
  const total = reviews.reduce((sum, review) => {
    return sum + (
      review.categories.punctuality +
      review.categories.quality +
      review.categories.communication +
      review.categories.value
    ) / 4;
  }, 0);
  
  return total / reviews.length;
};
```

## 🛡️ Security & Trust

### 1. **Identity Verification**
- **DNI Validation** - Argentine national ID
- **Phone Verification** - SMS confirmation
- **Email Verification** - Account activation
- **Photo ID Upload** - Document verification

### 2. **Trust Features**
- **Verified Badge** - For verified workers
- **Insurance Coverage** - Worker protection
- **Dispute Resolution** - Conflict handling
- **Background Checks** - Safety assurance

## 📊 Analytics & Insights

### 1. **Worker Dashboard**
```typescript
interface WorkerAnalytics {
  totalJobs: number;
  totalEarnings: number;
  averageRating: number;
  responseRate: number;
  completionRate: number;
  topServices: ServiceCategory[];
  monthlyGrowth: number;
}
```

### 2. **Performance Metrics**
- **Response Time** - How quickly workers respond
- **Completion Rate** - Jobs completed successfully
- **Client Satisfaction** - Average ratings
- **Earnings Growth** - Monthly income trends

## 🔄 Workflow Integration

### 1. **Job Request Flow**
```
Client Request → Worker Notification → Worker Accepts → 
Job Execution → Payment → Review
```

### 2. **Communication System**
- **In-App Messaging** - Direct communication
- **Photo Sharing** - Job documentation
- **Status Updates** - Real-time progress
- **Payment Notifications** - Transaction updates

## 🚀 Future Enhancements

### 1. **Advanced Features**
- **AI Matching** - Smart worker-client pairing
- **Scheduling System** - Calendar integration
- **Video Calls** - Remote consultations
- **AR Support** - Augmented reality assistance

### 2. **Business Tools**
- **Invoice Generation** - Professional billing
- **Tax Reporting** - Financial management
- **Inventory Tracking** - Material management
- **Team Management** - Multiple workers

---

**Next**: Let's implement the basic worker registration API endpoints! 🚀 