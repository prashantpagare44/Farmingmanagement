import express from 'express'
import { getMetricsData } from '../controllers/dashcontroller/getMetricsData.js';

import authMiddleware from '../middlewares/authmiddleware.js' 

const router = express.Router();

router.get('/metrics', authMiddleware, getMetricsData);
export default router



