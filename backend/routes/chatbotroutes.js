import express from 'express'
import { aiQuery  } from '../controllers/chatbotai.js'; 

import authMiddleware from '../middlewares/authmiddleware.js'
const router = express.Router();

router.post('/chatbot', authMiddleware, aiQuery);
export default router



