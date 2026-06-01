import express from 'express';
import { search } from '../controllers/searchController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.get('/', search);
router.post('/', protect, search);
export default router;
