// routes/authRoutes.js

import express from 'express';
import jwt from 'jsonwebtoken';
const router = express.Router();
import passport from 'passport';
import Authmiddleware from '../middlewares/authmiddleware.js';
import multer from 'multer'
import User from '../models/User.js';


import { register } from '../controllers/authController/registerController.js';
import { login } from '../controllers/authController/loginController.js';
import { Completeprofile } from '../controllers/authController/profileController.js';
import { forgotPassword } from '../controllers/authController/forgotController.js';
import { resetPassword } from '../controllers/authController/resetPassword.js';


const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }
});

router.post('/register', register);
router.post('/login', login);

router.get('/google', passport.authenticate('google', {
    scope: ['profile', 'email']
}));

router.get('/google/callback', passport.authenticate('google', { session: false }), async (req, res) => {
    if (!req.user) {
        return res.redirect('http://localhost:5173/login');
    }
    const user = await User.findById(req.user._id);
    if (!user) {
        return res.redirect('http://localhost:5173/login');
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '2d' });
    if (user.isProfileComplete) {
        res.redirect(`http://localhost:5173/dashboard?token=${token}`);
    } else {
        res.redirect(`http://localhost:5173/complete-profile?token=${token}`);
    }
});

router.post('/complete-profile', Authmiddleware, upload.single('profilePicture'), Completeprofile);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);

export default router;