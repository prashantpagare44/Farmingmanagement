// backend/controllers/organicController.js (New File)

import Crop from '../models/crop.js'; 
import OrganicRemedy from '../models/OrganicRemedy.js'; 


import { GoogleGenAI } from '@google/genai';
import User from '../models/User.js';

const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);
const model = "gemini-2.5-flash"; 

export const getOrganicDiagnosis = async (req, res) => {
    const { problemName, cropName } = req.body; 
    
    if (!problemName) {
        return res.status(400).json({ message: 'कृपया कीट या रोग का नाम दर्ज करें।' });
    }

    try {
        const prompt = `
            आप भारत के जैविक कृषि विशेषज्ञ हैं।
            आपके पास फ़सल '${cropName}' में '${problemName}' की समस्या है।
            कृपया इसके लिए सबसे प्रभावी, आसानी से बनाया जाने वाला, **जैविक उपचार** हिंदी में विस्तार से सुझाएँ।
            उत्तर को निम्नलिखित तीन भागों में प्रस्तुत करें:
            1. उपचार का नाम (जैसे: नीम तेल का घोल)
            2. बनाने की विधि
            3. उपयोग (कितनी बार छिड़काव करें)
        `;

        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: { temperature: 0.3 }
        });
        
        res.status(200).json({ remedy: response.text });

    } catch (error) {
        console.error(' Gemini Organic Diagnosis Error:', error);
        res.status(500).json({ message: 'AI निदान सेवा विफल। Key या नेटवर्क की जाँच करें।' });
    }
};


export const getOrganicRemedies = async (req, res) => {
    try {
        const remedies = await OrganicRemedy.find({});
        res.status(200).json(remedies);
    } catch (error) {
        res.status(500).json({ message: 'उपचार सूची लाने में विफल।' });
    }
};

export const getRotationAdvice = async (req, res) => {
    const userId = req.user.id;
    try {
        const lastCrop = await Crop.findOne({ user: userId }).sort({ plantingDate: -1 });

        let advice = "मिट्टी को स्वस्थ रखने के लिए फसल चक्रण ज़रूरी है।";

        if (lastCrop) {
            const lastCropName = lastCrop.name;
            
            if (lastCropName === 'WHEAT' || lastCropName === 'RICE') {
                advice = `पिछली फ़सल (${lastCropName}) के बाद, मिट्टी की नाइट्रोजन को बढ़ाने के लिए दलहनी (दालों वाली) फ़सलें (जैसे चना या अरहर) बोना सबसे अच्छा है।`;
            } else if (lastCropName === 'SOYBEAN' || lastCropName === 'GRAM') {
                advice = `आपकी पिछली फ़सल दलहनी थी। अब मिट्टी के पोषक तत्वों को संतुलित करने के लिए अनाज (जैसे गेहूँ या मक्का) की बुवाई करें।`;
            }
        }

        res.status(200).json({ advice: advice });

    } catch (error) {
        res.status(500).json({ message: 'फसल चक्रण सुझाव विफल।' });
    }
};