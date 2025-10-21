import express from 'express'
import { getMetricsdata } from '../controllers/dashcontroller/getMetricsData.js';

import authMiddleware from '../middlewares/authmiddleware.js' 

const router = express.Router();

router.get('/metrics', authMiddleware, getMetricsdata);
export default router



