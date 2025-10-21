import dotenv from 'dotenv';
dotenv.config();

import { GoogleGenAI } from '@google/genai'
import User from '../models/User.js'

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const model = "gemini-2.5-flash"

export const genCropRecommendation = async(req, res)=>{

    const userId = req.user._id;

    try{
    const user = await User.findById(userId); 
        if(!user || ! user.soilType || !user.state)
        {
            return res.status(400).json({message:'प्रोफ़ाइल में मिट्टी या राज्य की जानकारी अधूरी है।'})
        }
        const userSoil = user.soilType.toUpperCase(); // ✅ UPPERCASE का उपयोग करें
        const userState = user.state.toUpperCase();

          const prompt = `
            आप भारत के एक कृषि विशेषज्ञ हैं।
            आपके सामने एक किसान है जिसका राज्य '${userState}' है और मिट्टी का प्रकार '${userSoil}' है।
            इन कारकों को ध्यान में रखते हुए, अत्यधिक उपज (highest yield) और बाज़ार मूल्य के लिए, 
            आप उसे कौन सी 3 फ़सलें सुझाएँगे? 
            उत्तर को एक सादी, हिंदी सूची (केवल फसलों के नाम, उदाहरण: गेहूँ, चना, सोयाबीन) के रूप में दें।
        `;

        const response = await ai.models.generateContent({
            model:model,
            contents:prompt,
            config:{
                temperature:0.2
            }
        })
        const rawText = response.text.trim();

        const recommendedCrops = rawText.split('/n')
        .map(line=>line.replace(/^\d+\.\s*/,'').trim())
        .filter(line=>line.length>0);

        res.status(200).json({
            message:`आपके लिए Gemini AI की सलाह: ${recommendedCrops.join(', ')}`,
            recommendation:recommendedCrops
        });
         
    }
    catch(error)
    {
       console.log('Gemini Api error',error)
       res.status(500).json({message:"Ai connection failed"})
    }
}

