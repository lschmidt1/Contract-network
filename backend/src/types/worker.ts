/**
 * @fileoverview TypeScript types for Worker Registration Platform
 * @description Defines interfaces and types for workers, services, and related data
 * @author Your Name
 * @version 1.0.0
 */

/**
 * Service categories available in Argentina
 */
export enum ServiceCategory {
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

/**
 * Verification levels for workers
 */
export enum VerificationLevel {
  PENDING = "pending",      // Just registered
  BASIC = "basic",          // ID verified
  VERIFIED = "verified",    // Documents checked
  PREMIUM = "premium"       // Background check passed
}

/**
 * Worker registration request interface
 */
export interface WorkerRegistrationRequest {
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
  
  // Availability
  availability: AvailabilitySchedule;
}

/**
 * Worker profile interface
 */
export interface WorkerProfile {
  id: string;
  userId: string;
  businessName: string;
  description: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  latitude?: number;
  longitude?: number;
  hourlyRate: number;
  isVerified: boolean;
  isAvailable: boolean;
  rating?: number;
  totalReviews: number;
  verificationLevel: VerificationLevel;
  services: WorkerService[];
  availability: AvailabilitySchedule;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Worker service interface
 */
export interface WorkerService {
  id: string;
  workerId: string;
  category: ServiceCategory;
  experienceYears: number;
  certificationUrl?: string;
  isVerified: boolean;
}

/**
 * Availability schedule interface
 */
export interface AvailabilitySchedule {
  monday: TimeSlot[];
  tuesday: TimeSlot[];
  wednesday: TimeSlot[];
  thursday: TimeSlot[];
  friday: TimeSlot[];
  saturday: TimeSlot[];
  sunday: TimeSlot[];
}

/**
 * Time slot interface
 */
export interface TimeSlot {
  startTime: string; // Format: "09:00"
  endTime: string;   // Format: "17:00"
  isAvailable: boolean;
}

/**
 * Worker search filters interface
 */
export interface WorkerSearchFilters {
  service?: ServiceCategory;
  location?: {
    city?: string;
    province?: string;
    radius?: number; // km
  };
  priceRange?: {
    min?: number;
    max?: number;
  };
  availability?: {
    date?: Date;
    time?: string;
  };
  rating?: number;
  verified?: boolean;
  page?: number;
  limit?: number;
}

/**
 * Worker rates interface
 */
export interface WorkerRates {
  hourlyRate: number;
  serviceRates: {
    [serviceId: string]: number;
  };
  minimumHours: number;
  travelFee: number;
  emergencyFee: number;
}

/**
 * Worker review interface
 */
export interface WorkerReview {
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
  photos?: string[]; // Job photos
  createdAt: Date;
}

/**
 * Worker analytics interface
 */
export interface WorkerAnalytics {
  totalJobs: number;
  totalEarnings: number;
  averageRating: number;
  responseRate: number;
  completionRate: number;
  topServices: ServiceCategory[];
  monthlyGrowth: number;
}

/**
 * API Response interfaces
 */
export interface WorkerRegistrationResponse {
  success: boolean;
  data: {
    worker: WorkerProfile;
    message: string;
  };
  timestamp: string;
}

export interface WorkerListResponse {
  success: boolean;
  data: WorkerProfile[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  timestamp: string;
}

export interface WorkerDetailResponse {
  success: boolean;
  data: WorkerProfile;
  timestamp: string;
} 