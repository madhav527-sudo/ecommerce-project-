import express from 'express';
import {
  registerPartner,
  getPartnerDashboard,
  toggleOnline,
  getAvailableOrders,
  acceptOrder,
  completeDelivery,
} from '../controllers/deliveryController.js';
import { protect, deliveryPartner } from '../middleware/auth.js';

const router = express.Router();
router.post('/register', protect, registerPartner);
router.get('/dashboard', protect, deliveryPartner, getPartnerDashboard);
router.put('/online', protect, deliveryPartner, toggleOnline);
router.get('/orders', protect, deliveryPartner, getAvailableOrders);
router.post('/orders/:orderId/accept', protect, deliveryPartner, acceptOrder);
router.post('/orders/:orderId/complete', protect, deliveryPartner, completeDelivery);
export default router;
