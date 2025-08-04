/**
 * @fileoverview Worker controller for Worker Registration Platform
 * @description Handles worker registration, profile management, and search functionality
 * @author Your Name
 * @version 1.0.0
 */

import { Request, Response } from 'express';
import { 
  WorkerRegistrationRequest, 
  WorkerProfile, 
  WorkerSearchFilters,
  WorkerRegistrationResponse,
  WorkerListResponse,
  WorkerDetailResponse,
  ServiceCategory,
  VerificationLevel
} from '../types/worker';
import { ValidationError, NotFoundError } from '../types/error';

/**
 * Worker controller class
 */
export class WorkerController {
  
  /**
   * Register a new worker
   * POST /api/workers/register
   */
  static async registerWorker(req: Request, res: Response): Promise<void> {
    try {
      const registrationData: WorkerRegistrationRequest = req.body;
      
      // Validate required fields
      if (!registrationData.firstName || !registrationData.lastName) {
        throw new ValidationError('First name and last name are required');
      }
      
      if (!registrationData.email) {
        throw new ValidationError('Email is required');
      }
      
      if (!registrationData.phone) {
        throw new ValidationError('Phone number is required');
      }
      
      if (!registrationData.dni) {
        throw new ValidationError('DNI (Argentine ID) is required');
      }
      
      if (!registrationData.businessName) {
        throw new ValidationError('Business name is required');
      }
      
      if (!registrationData.services || registrationData.services.length === 0) {
        throw new ValidationError('At least one service category is required');
      }
      
      if (!registrationData.hourlyRate || registrationData.hourlyRate <= 0) {
        throw new ValidationError('Valid hourly rate is required');
      }
      
      // TODO: Add database integration
      // For now, create a mock worker profile
      const mockWorker: WorkerProfile = {
        id: `worker_${Date.now()}`,
        userId: `user_${Date.now()}`,
        businessName: registrationData.businessName,
        description: registrationData.description,
        phone: registrationData.phone,
        address: registrationData.address,
        city: registrationData.city,
        province: registrationData.province,
        postalCode: registrationData.postalCode,
        hourlyRate: registrationData.hourlyRate,
        isVerified: false,
        isAvailable: true,
        totalReviews: 0,
        verificationLevel: VerificationLevel.PENDING,
        services: registrationData.services.map(service => ({
          id: `service_${Date.now()}_${Math.random()}`,
          workerId: `worker_${Date.now()}`,
          category: service,
          experienceYears: 0,
          isVerified: false
        })),
        availability: registrationData.availability,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      const response: WorkerRegistrationResponse = {
        success: true,
        data: {
          worker: mockWorker,
          message: 'Worker registered successfully. Please complete verification to start receiving job requests.'
        },
        timestamp: new Date().toISOString()
      };
      
      res.status(201).json(response);
      
    } catch (error) {
      if (error instanceof ValidationError) {
        res.status(400).json({
          success: false,
          error: {
            message: error.message,
            statusCode: 400,
            timestamp: new Date().toISOString()
          }
        });
      } else {
        res.status(500).json({
          success: false,
          error: {
            message: 'Internal server error',
            statusCode: 500,
            timestamp: new Date().toISOString()
          }
        });
      }
    }
  }
  
  /**
   * Get all workers with optional filters
   * GET /api/workers
   */
  static async getWorkers(req: Request, res: Response): Promise<void> {
    try {
      const filters: WorkerSearchFilters = {
        service: req.query.service as ServiceCategory,
        location: {
          city: req.query.city as string,
          province: req.query.province as string,
          radius: req.query.radius ? parseInt(req.query.radius as string) : undefined
        },
        priceRange: {
          min: req.query.minPrice ? parseInt(req.query.minPrice as string) : undefined,
          max: req.query.maxPrice ? parseInt(req.query.maxPrice as string) : undefined
        },
        rating: req.query.rating ? parseInt(req.query.rating as string) : undefined,
        verified: req.query.verified === 'true',
        page: req.query.page ? parseInt(req.query.page as string) : 1,
        limit: req.query.limit ? parseInt(req.query.limit as string) : 10
      };
      
      // TODO: Add database integration
      // For now, return mock data
      const mockWorkers: WorkerProfile[] = [
        {
          id: 'worker_1',
          userId: 'user_1',
          businessName: 'Juan Electricista',
          description: 'Electricista profesional con 10 años de experiencia',
          phone: '+54 9 11 1234-5678',
          address: 'Av. Corrientes 1234',
          city: 'Buenos Aires',
          province: 'Buenos Aires',
          postalCode: '1043',
          hourlyRate: 2500,
          isVerified: true,
          isAvailable: true,
          rating: 4.8,
          totalReviews: 45,
          verificationLevel: VerificationLevel.VERIFIED,
          services: [
            {
              id: 'service_1',
              workerId: 'worker_1',
              category: ServiceCategory.ELECTRICIAN,
              experienceYears: 10,
              isVerified: true
            }
          ],
          availability: {
            monday: [{ startTime: '08:00', endTime: '18:00', isAvailable: true }],
            tuesday: [{ startTime: '08:00', endTime: '18:00', isAvailable: true }],
            wednesday: [{ startTime: '08:00', endTime: '18:00', isAvailable: true }],
            thursday: [{ startTime: '08:00', endTime: '18:00', isAvailable: true }],
            friday: [{ startTime: '08:00', endTime: '18:00', isAvailable: true }],
            saturday: [{ startTime: '08:00', endTime: '14:00', isAvailable: true }],
            sunday: [{ startTime: '09:00', endTime: '13:00', isAvailable: false }]
          },
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date()
        },
        {
          id: 'worker_2',
          userId: 'user_2',
          businessName: 'Plomería Express',
          description: 'Servicios de plomería 24/7',
          phone: '+54 9 11 9876-5432',
          address: 'Calle Florida 567',
          city: 'Buenos Aires',
          province: 'Buenos Aires',
          postalCode: '1005',
          hourlyRate: 3000,
          isVerified: true,
          isAvailable: true,
          rating: 4.6,
          totalReviews: 32,
          verificationLevel: VerificationLevel.VERIFIED,
          services: [
            {
              id: 'service_2',
              workerId: 'worker_2',
              category: ServiceCategory.PLUMBER,
              experienceYears: 8,
              isVerified: true
            }
          ],
          availability: {
            monday: [{ startTime: '00:00', endTime: '23:59', isAvailable: true }],
            tuesday: [{ startTime: '00:00', endTime: '23:59', isAvailable: true }],
            wednesday: [{ startTime: '00:00', endTime: '23:59', isAvailable: true }],
            thursday: [{ startTime: '00:00', endTime: '23:59', isAvailable: true }],
            friday: [{ startTime: '00:00', endTime: '23:59', isAvailable: true }],
            saturday: [{ startTime: '00:00', endTime: '23:59', isAvailable: true }],
            sunday: [{ startTime: '00:00', endTime: '23:59', isAvailable: true }]
          },
          createdAt: new Date('2024-02-01'),
          updatedAt: new Date()
        }
      ];
      
      const response: WorkerListResponse = {
        success: true,
        data: mockWorkers,
        pagination: {
          page: filters.page || 1,
          limit: filters.limit || 10,
          total: mockWorkers.length,
          totalPages: Math.ceil(mockWorkers.length / (filters.limit || 10))
        },
        timestamp: new Date().toISOString()
      };
      
      res.status(200).json(response);
      
    } catch (error) {
      res.status(500).json({
        success: false,
        error: {
          message: 'Internal server error',
          statusCode: 500,
          timestamp: new Date().toISOString()
        }
      });
    }
  }
  
  /**
   * Get worker by ID
   * GET /api/workers/:id
   */
  static async getWorkerById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      
      if (!id) {
        throw new ValidationError('Worker ID is required');
      }
      
      // TODO: Add database integration
      // For now, return mock data
      const mockWorker: WorkerProfile = {
        id: id,
        userId: 'user_1',
        businessName: 'Juan Electricista',
        description: 'Electricista profesional con 10 años de experiencia en instalaciones residenciales y comerciales. Especializado en instalaciones eléctricas, reparaciones y mantenimiento.',
        phone: '+54 9 11 1234-5678',
        address: 'Av. Corrientes 1234',
        city: 'Buenos Aires',
        province: 'Buenos Aires',
        postalCode: '1043',
        latitude: -34.6037,
        longitude: -58.3816,
        hourlyRate: 2500,
        isVerified: true,
        isAvailable: true,
        rating: 4.8,
        totalReviews: 45,
        verificationLevel: VerificationLevel.VERIFIED,
        services: [
          {
            id: 'service_1',
            workerId: id,
            category: ServiceCategory.ELECTRICIAN,
            experienceYears: 10,
            certificationUrl: 'https://example.com/certification.pdf',
            isVerified: true
          }
        ],
        availability: {
          monday: [{ startTime: '08:00', endTime: '18:00', isAvailable: true }],
          tuesday: [{ startTime: '08:00', endTime: '18:00', isAvailable: true }],
          wednesday: [{ startTime: '08:00', endTime: '18:00', isAvailable: true }],
          thursday: [{ startTime: '08:00', endTime: '18:00', isAvailable: true }],
          friday: [{ startTime: '08:00', endTime: '18:00', isAvailable: true }],
          saturday: [{ startTime: '08:00', endTime: '14:00', isAvailable: true }],
          sunday: [{ startTime: '09:00', endTime: '13:00', isAvailable: false }]
        },
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date()
      };
      
      const response: WorkerDetailResponse = {
        success: true,
        data: mockWorker,
        timestamp: new Date().toISOString()
      };
      
      res.status(200).json(response);
      
    } catch (error) {
      if (error instanceof ValidationError) {
        res.status(400).json({
          success: false,
          error: {
            message: error.message,
            statusCode: 400,
            timestamp: new Date().toISOString()
          }
        });
      } else {
        res.status(500).json({
          success: false,
          error: {
            message: 'Internal server error',
            statusCode: 500,
            timestamp: new Date().toISOString()
          }
        });
      }
    }
  }
  
  /**
   * Update worker profile
   * PUT /api/workers/:id
   */
  static async updateWorker(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const updateData = req.body;
      
      if (!id) {
        throw new ValidationError('Worker ID is required');
      }
      
      // TODO: Add database integration
      // For now, return success response
      const response = {
        success: true,
        data: {
          message: 'Worker profile updated successfully',
          workerId: id
        },
        timestamp: new Date().toISOString()
      };
      
      res.status(200).json(response);
      
    } catch (error) {
      if (error instanceof ValidationError) {
        res.status(400).json({
          success: false,
          error: {
            message: error.message,
            statusCode: 400,
            timestamp: new Date().toISOString()
          }
        });
      } else {
        res.status(500).json({
          success: false,
          error: {
            message: 'Internal server error',
            statusCode: 500,
            timestamp: new Date().toISOString()
          }
        });
      }
    }
  }
  
  /**
   * Get service categories
   * GET /api/workers/services
   */
  static async getServiceCategories(req: Request, res: Response): Promise<void> {
    try {
      const categories = Object.values(ServiceCategory).map(category => ({
        value: category,
        label: getServiceCategoryLabel(category),
        description: getServiceCategoryDescription(category)
      }));
      
      res.status(200).json({
        success: true,
        data: categories,
        timestamp: new Date().toISOString()
      });
      
    } catch (error) {
      res.status(500).json({
        success: false,
        error: {
          message: 'Internal server error',
          statusCode: 500,
          timestamp: new Date().toISOString()
        }
      });
    }
  }
}

/**
 * Helper function to get service category labels in Spanish
 */
function getServiceCategoryLabel(category: ServiceCategory): string {
  const labels: Record<ServiceCategory, string> = {
    [ServiceCategory.ELECTRICIAN]: 'Electricista',
    [ServiceCategory.PLUMBER]: 'Plomero',
    [ServiceCategory.CARPENTER]: 'Carpintero',
    [ServiceCategory.PAINTER]: 'Pintor',
    [ServiceCategory.MASON]: 'Albañil',
    [ServiceCategory.CLEANING]: 'Limpieza',
    [ServiceCategory.GARDENING]: 'Jardinería',
    [ServiceCategory.APPLIANCE_REPAIR]: 'Reparación de Electrodomésticos',
    [ServiceCategory.AIR_CONDITIONING]: 'Aire Acondicionado',
    [ServiceCategory.SECURITY]: 'Seguridad',
    [ServiceCategory.MOVING]: 'Mudanzas'
  };
  
  return labels[category];
}

/**
 * Helper function to get service category descriptions
 */
function getServiceCategoryDescription(category: ServiceCategory): string {
  const descriptions: Record<ServiceCategory, string> = {
    [ServiceCategory.ELECTRICIAN]: 'Instalaciones eléctricas, reparaciones y mantenimiento',
    [ServiceCategory.PLUMBER]: 'Reparaciones de plomería, instalaciones y mantenimiento',
    [ServiceCategory.CARPENTER]: 'Trabajos de carpintería, muebles y reparaciones',
    [ServiceCategory.PAINTER]: 'Pintura interior y exterior, decoración',
    [ServiceCategory.MASON]: 'Construcción, albañilería y reparaciones',
    [ServiceCategory.CLEANING]: 'Servicios de limpieza residencial y comercial',
    [ServiceCategory.GARDENING]: 'Jardinería, paisajismo y mantenimiento de exteriores',
    [ServiceCategory.APPLIANCE_REPAIR]: 'Reparación de electrodomésticos y equipos',
    [ServiceCategory.AIR_CONDITIONING]: 'Instalación y mantenimiento de aire acondicionado',
    [ServiceCategory.SECURITY]: 'Sistemas de seguridad y vigilancia',
    [ServiceCategory.MOVING]: 'Servicios de mudanza y traslado'
  };
  
  return descriptions[category];
} 