import express from 'express';
const router = express.Router();
import { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } from '../controllers/testimonialController.js';

// Public routes
router.route('/').get(getTestimonials);

// Admin routes (would need auth middleware in production)
router.route('/').post(createTestimonial);
router.route('/:id').put(updateTestimonial).delete(deleteTestimonial);

export default router;
