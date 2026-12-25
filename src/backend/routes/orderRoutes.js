import express from 'express';
const router = express.Router();
import { createOrder, getMyOrders, getOrders, getOrderById, updateOrderStatus, deleteOrder } from '../controllers/orderController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

router.route('/').post(protect, createOrder).get(protect, admin, getOrders);
router.get('/mine', protect, getMyOrders);
router.route('/:id').get(protect, admin, getOrderById).put(protect, admin, updateOrderStatus).delete(protect, admin, deleteOrder);

export default router;
