/**
 * @fileoverview Worker routes for Worker Registration Platform
 * @description Defines all worker-related API endpoints
 * @author Your Name
 * @version 1.0.0
 */

import { Router } from 'express';
import { WorkerController } from '../controllers/workerController';

const router = Router();

/**
 * @route   POST /api/workers/register
 * @desc    Register a new worker
 * @access  Public
 */
router.post('/register', WorkerController.registerWorker);

/**
 * @route   GET /api/workers
 * @desc    Get all workers with optional filters
 * @access  Public
 * @query   service - Service category filter
 * @query   city - City filter
 * @query   province - Province filter
 * @query   radius - Search radius in km
 * @query   minPrice - Minimum hourly rate
 * @query   maxPrice - Maximum hourly rate
 * @query   rating - Minimum rating
 * @query   verified - Filter by verification status
 * @query   page - Page number for pagination
 * @query   limit - Number of results per page
 */
router.get('/', WorkerController.getWorkers);

/**
 * @route   GET /api/workers/services
 * @desc    Get all available service categories
 * @access  Public
 */
router.get('/services', WorkerController.getServiceCategories);

/**
 * @route   GET /api/workers/:id
 * @desc    Get worker by ID
 * @access  Public
 * @param   id - Worker ID
 */
router.get('/:id', WorkerController.getWorkerById);

/**
 * @route   PUT /api/workers/:id
 * @desc    Update worker profile
 * @access  Private (requires authentication)
 * @param   id - Worker ID
 */
router.put('/:id', WorkerController.updateWorker);

export default router; 