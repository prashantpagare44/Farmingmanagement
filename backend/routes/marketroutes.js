import express from 'express'

import { searchMandis, getCropList, getHistoricalPrices } from '../controllers/Marketcontroller/marketcontroller.js'; 
import { addCrop, getCrops } from '../controllers/cropcontroller.js'
import authMiddleware from '../middlewares/authmiddleware.js';
// import {genCropRecommendation} from '../controllers/aicontroller.js'
import { diagnoseCrop } from '../controllers/aicontroller.js'
import { getOrganicRemedies, getRotationAdvice,getOrganicDiagnosis } from '../controllers/organiccontroller.js';
import multer from 'multer';
const router = express.Router();
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});


router.post('/search-mandis', authMiddleware, searchMandis);
router.get('/crops', authMiddleware, getCropList);
router.post('/historical-prices', authMiddleware, getHistoricalPrices);
// router.get('/ai/recommendation',authMiddleware,genCropRecommendation)
router.post('/diagnose', upload.single('cropImage'),diagnoseCrop)
router.post('/crop/add', authMiddleware, addCrop);
router.get('/crop/list', authMiddleware, getCrops);
router.get('/organic/remedies', authMiddleware, getOrganicRemedies);
router.get('/organic/rotation', authMiddleware, getRotationAdvice);
router.post('/organic/diagnosis', authMiddleware, getOrganicDiagnosis)



export default router;