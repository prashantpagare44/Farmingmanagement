import express from 'express'

import { searchMandis, getCropList, getHistoricalPrices } from '../controllers/Marketcontroller/marketcontroller.js'; 

import authMiddleware from '../middlewares/authmiddleware.js';
import {genCropRecommendation} from '../controllers/aicontroller.js'
import { diagnoseCropImage } from '../controllers/diagnose.js'
import multer from 'multer';
const router = express.Router();
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});


router.post('/search-mandis', authMiddleware, searchMandis);
router.get('/crops', authMiddleware, getCropList);
router.post('/historical-prices', authMiddleware, getHistoricalPrices);
router.get('/ai/recommendation',authMiddleware,genCropRecommendation)
router.post('/ai/diagnose', upload.single('cropImage'),diagnoseCropImage)



export default router;