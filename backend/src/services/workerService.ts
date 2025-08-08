/**
 * @fileoverview Worker Service - Business logic and database operations for workers
 * @description Handles all worker-related database operations and business logic
 * @author Leandro Schmidt
 * @version 1.0.0
 */

import pool from '../config/database';
import { 
  WorkerProfile, 
  WorkerRegistrationRequest,
  WorkerSearchFilters,
  VerificationLevel,
  AvailabilitySchedule 
} from '../types/worker';
import { DatabaseError, ValidationError } from '../types/error';

/**
 * Default availability schedule for new workers
 */
const DEFAULT_AVAILABILITY: AvailabilitySchedule = {
  monday: [{ startTime: '09:00', endTime: '17:00', isAvailable: true }],
  tuesday: [{ startTime: '09:00', endTime: '17:00', isAvailable: true }],
  wednesday: [{ startTime: '09:00', endTime: '17:00', isAvailable: true }],
  thursday: [{ startTime: '09:00', endTime: '17:00', isAvailable: true }],
  friday: [{ startTime: '09:00', endTime: '17:00', isAvailable: true }],
  saturday: [{ startTime: '09:00', endTime: '13:00', isAvailable: true }],
  sunday: [{ startTime: '10:00', endTime: '14:00', isAvailable: false }]
};

/**
 * Worker Service Interface
 */
interface IWorkerService {
  getAllWorkers(filters?: WorkerSearchFilters): Promise<WorkerProfile[]>;
  getWorkerById(id: number): Promise<WorkerProfile | null>;
  createWorker(data: WorkerRegistrationRequest): Promise<WorkerProfile>;
  getWorkersByService(serviceId: number): Promise<WorkerProfile[]>;
}

/**
 * Worker Service Class - Implements all worker business logic
 */
export class WorkerService implements IWorkerService {
  
  /**
   * Get all workers with optional filtering
   */
  async getAllWorkers(filters?: WorkerSearchFilters): Promise<WorkerProfile[]> {
    try {
      let query = `
        SELECT DISTINCT
          w.id,
          w.first_name,
          w.last_name,
          w.email,
          w.phone,
          w.business_name,
          w.description,
          w.address,
          w.city,
          w.province,
          w.postal_code,
          w.hourly_rate,
          w.is_verified,
          w.created_at,
          w.updated_at
        FROM workers w
        ORDER BY w.created_at DESC
      `;
      
      console.log('🔍 Executing getAllWorkers query');
      
      const result = await pool.query(query);
      
      // Transform database rows to WorkerProfile objects
      const workers: WorkerProfile[] = result.rows.map(row => ({
        id: row.id.toString(),
        userId: `user_${row.id}`,
        businessName: row.business_name,
        description: row.description,
        phone: row.phone,
        address: row.address,
        city: row.city,
        province: row.province,
        postalCode: row.postal_code,
        hourlyRate: parseFloat(row.hourly_rate),
        isVerified: row.is_verified,
        isAvailable: true,
        rating: 4.5,
        totalReviews: 0,
        verificationLevel: row.is_verified ? VerificationLevel.VERIFIED : VerificationLevel.PENDING,
        services: [],
        availability: DEFAULT_AVAILABILITY,
        createdAt: new Date(row.created_at),
        updatedAt: new Date(row.updated_at)
      }));
      
      console.log(`✅ Found ${workers.length} workers`);
      return workers;
      
    } catch (error) {
      console.error('❌ Error in getAllWorkers:', error);
      throw new DatabaseError('Failed to fetch workers from database');
    }
  }
  
  /**
   * Get worker by ID
   */
  async getWorkerById(id: number): Promise<WorkerProfile | null> {
    try {
      const query = `
        SELECT *
        FROM workers w
        WHERE w.id = $1
      `;
      
      console.log('🔍 Getting worker by ID:', id);
      
      const result = await pool.query(query, [id]);
      
      if (result.rows.length === 0) {
        return null;
      }
      
      const row = result.rows[0];
      
      const worker: WorkerProfile = {
        id: row.id.toString(),
        userId: `user_${row.id}`,
        businessName: row.business_name,
        description: row.description,
        phone: row.phone,
        address: row.address,
        city: row.city,
        province: row.province,
        postalCode: row.postal_code,
        hourlyRate: parseFloat(row.hourly_rate),
        isVerified: row.is_verified,
        isAvailable: true,
        rating: 4.5,
        totalReviews: 0,
        verificationLevel: row.is_verified ? VerificationLevel.VERIFIED : VerificationLevel.PENDING,
        services: [],
        availability: DEFAULT_AVAILABILITY,
        createdAt: new Date(row.created_at),
        updatedAt: new Date(row.updated_at)
      };
      
      console.log('✅ Found worker:', worker.businessName);
      return worker;
      
    } catch (error) {
      console.error('❌ Error in getWorkerById:', error);
      throw new DatabaseError(`Failed to fetch worker with ID ${id}`);
    }
  }
  
  /**
   * Create new worker
   */
  async createWorker(data: WorkerRegistrationRequest): Promise<WorkerProfile> {
    try {
      // Validate required fields
      if (!data.firstName || !data.lastName) {
        throw new ValidationError('First name and last name are required');
      }
      
      if (!data.email) {
        throw new ValidationError('Email is required');
      }
      
      const insertQuery = `
        INSERT INTO workers (
          first_name, last_name, email, phone, dni, 
          business_name, description, address, city, 
          province, postal_code, hourly_rate, is_verified
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13
        ) RETURNING *
      `;
      
      const values = [
        data.firstName,
        data.lastName,
        data.email,
        data.phone,
        data.dni,
        data.businessName,
        data.description,
        data.address,
        data.city,
        data.province,
        data.postalCode,
        data.hourlyRate,
        false
      ];
      
      console.log('🔨 Creating new worker:', data.businessName);
      
      const result = await pool.query(insertQuery, values);
      const newWorker = result.rows[0];
      
      const worker: WorkerProfile = {
        id: newWorker.id.toString(),
        userId: `user_${newWorker.id}`,
        businessName: newWorker.business_name,
        description: newWorker.description,
        phone: newWorker.phone,
        address: newWorker.address,
        city: newWorker.city,
        province: newWorker.province,
        postalCode: newWorker.postal_code,
        hourlyRate: parseFloat(newWorker.hourly_rate),
        isVerified: newWorker.is_verified,
        isAvailable: true,
        rating: 0,
        totalReviews: 0,
        verificationLevel: VerificationLevel.PENDING,
        services: [],
        availability: data.availability || {},
        createdAt: new Date(newWorker.created_at),
        updatedAt: new Date(newWorker.updated_at)
      };
      
      console.log('✅ Worker created successfully with ID:', worker.id);
      return worker;
      
    } catch (error) {
      console.error('❌ Error in createWorker:', error);
      throw new DatabaseError('Failed to create worker');
    }
  }
  
  /**
   * Get workers by service category
   */
  async getWorkersByService(serviceId: number): Promise<WorkerProfile[]> {
    try {
      const query = `
        SELECT DISTINCT w.*
        FROM workers w
        INNER JOIN worker_services ws ON w.id = ws.worker_id
        WHERE ws.service_id = $1
        ORDER BY w.created_at DESC
      `;
      
      console.log('🔍 Getting workers for service ID:', serviceId);
      
      const result = await pool.query(query, [serviceId]);
      
      const workers: WorkerProfile[] = result.rows.map(row => ({
        id: row.id.toString(),
        userId: `user_${row.id}`,
        businessName: row.business_name,
        description: row.description,
        phone: row.phone,
        address: row.address,
        city: row.city,
        province: row.province,
        postalCode: row.postal_code,
        hourlyRate: parseFloat(row.hourly_rate),
        isVerified: row.is_verified,
        isAvailable: true,
        rating: 4.5,
        totalReviews: 0,
        verificationLevel: row.is_verified ? VerificationLevel.VERIFIED : VerificationLevel.PENDING,
        services: [],
        availability: DEFAULT_AVAILABILITY,
        createdAt: new Date(row.created_at),
        updatedAt: new Date(row.updated_at)
      }));
      
      console.log(`✅ Found ${workers.length} workers for service ${serviceId}`);
      return workers;
      
    } catch (error) {
      console.error('❌ Error in getWorkersByService:', error);
      throw new DatabaseError(`Failed to fetch workers for service ${serviceId}`);
    }
  }
}

// Export singleton instance
export const workerService = new WorkerService();
export default workerService;