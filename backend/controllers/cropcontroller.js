// backend/controllers/cropController.js

import Crop from '../models/crop.js';
import User from '../models/User.js'; // Optional: for user data

export const addCrop = async (req, res) => {
    const userId = req.user.id; 
    const { name, plantingDate } = req.body;

    try {
        if (!name || !plantingDate) {
            return res.status(400).json({ message: 'कृपया फ़सल का नाम और बुवाई की तिथि दोनों दर्ज करें।' });
        }
        
        const newCrop = new Crop({
            user: userId,
            name: name.toUpperCase(), 
            plantingDate: new Date(plantingDate)
        });

        await newCrop.save();
        res.status(201).json({ message: 'फसल सफलतापूर्वक जोड़ दी गई!', crop: newCrop });

    } catch (error) {
        console.error('Error adding crop:', error);
        res.status(500).json({ message: 'सर्वर में समस्या। फसल जोड़ने में विफल।' });
    }
};

export const getCrops = async (req, res) => {
    const userId = req.user.id; 

    try {
        const crops = await Crop.find({ user: userId }).sort({ plantingDate: -1 });

        res.status(200).json({ 
            crops: crops,
            message: `आपके लिए ${crops.length} फसलें मिलीं।`
        });

    } catch (error) {
        console.error('Error fetching crops:', error);
        res.status(500).json({ message: 'सर्वर में समस्या। फसलों की सूची लाने में विफल।' });
    }
};