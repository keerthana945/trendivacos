import express from 'express';
import productController from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all products
router.get('/', productController.getProducts);

// Get single product
router.get('/:id', productController.getProductById);

// Create a product (admin)
router.post('/', protect, admin, productController.createProduct);

// Update a product (admin)
router.put('/:id', protect, admin, productController.updateProduct);

// Delete a product (admin)
router.delete('/:id', protect, admin, productController.deleteProduct);

// Create product review
router.post('/:id/reviews', productController.createProductReview);

// Get top rated products
router.get('/top', productController.getTopProducts);

// Get products by category
router.get('/category/:category', productController.getProductsByCategory);

export default router;
