import express from 'express';
import {
  getDashboard,
  getCustomers,
  manageCoupons,
  manageOffers,
  getAnalytics,
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();
router.use(protect, admin);
router.get('/dashboard', getDashboard);
router.get('/customers', getCustomers);
router.get('/coupons', manageCoupons);
router.post('/coupons', manageCoupons);
router.get('/offers', manageOffers);
router.post('/offers', manageOffers);
router.get('/analytics', getAnalytics);
export default router;
