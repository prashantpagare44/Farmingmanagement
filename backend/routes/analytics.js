// backend/routes/analyticsRoutes.js

import express from 'express';
import {getWeatherHistory}  from '../controllers/analyticscontroller.js';
import  authmiddleware  from '../middlewares/authmiddleware.js'; // मान लें आपके पास auth middleware है

const router = express.Router();

// Route: GET /api/analytics/weather-history
// Description: पिछले 5 दिनों के मौसम का इतिहास दिखाता है
router.get('/weather-history', authmiddleware  , getWeatherHistory);

export default router;

// सुनिश्चित करें कि आप इस route को अपने server.js या app.js में उपयोग (use) करते हैं:
// app.use('/api/analytics', analyticscontroller);