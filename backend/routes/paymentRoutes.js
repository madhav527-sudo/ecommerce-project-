import express from 'express';
import {
  createRazorpayOrder,
  verifyRazorpayPayment,
  markCodPaid,
} from '../controllers/paymentController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);
router.post('/razorpay/create', createRazorpayOrder);
router.post('/razorpay/verify', verifyRazorpayPayment);
router.post('/cod/:orderId', markCodPaid);
export default router;
