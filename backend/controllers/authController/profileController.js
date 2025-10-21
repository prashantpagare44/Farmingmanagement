import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../../models/User.js';
import Auth from '../../models/Auth.js';
import { v2 as cloudinary } from 'cloudinary';
import streamifier from 'streamifier';

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});


export const Completeprofile = async (req, res) => {
    try {
        const userId = req.user.id;
        
        const profileUpdateData = {
            fullName: req.body.fullName,
            mobileNumber: req.body.mobileNumber,
            dateOfBirth: req.body.dateOfBirth,
            village: req.body.village,
            country: req.body.country,
            state: req.body.state,
            pinCode: req.body.pinCode,
            soilType: req.body.soilType,
            irrigationMethod: req.body.irrigationMethod,
            isProfileComplete: true,
        };

        
        if (req.file) {
            const uploadResult = await new Promise((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream(
                    { folder: 'smart-farming-profiles' },
                    (error, result) => {
                        if (error) reject(error);
                        resolve(result);
                    }
                );
                streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
            });
    
            profileUpdateData.profilePicture = uploadResult.secure_url;
        }

    
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            profileUpdateData,
            { new: true, runValidators: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        console.log("Updated User in DB:", updatedUser);

        res.status(200).json({
            message: 'Profile updated successfully',
            user: updatedUser
        });

    } catch (err) {
        console.error('Profile update error:', err.message);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
