import dotenv from 'dotenv';
dotenv.config();
import { GoogleGenAI } from '@google/genai';
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const model = "gemini-2.5-flash"; 


export const diagnoseCropImage = async (req, res) => {
    // 1. File & Auth Check
      // ✅ FIX: API Key की उपलब्धता जाँचें
    if (!GEMINI_API_KEY) {
        return res.status(503).json({ message: 'AI Service is unavailable. Please check the GEMINI_API_KEY in your .env file.' });
    }
    if (!req.file) {
        return res.status(400).json({ message: 'कृपया तस्वीर अपलोड करें।' });
    }
    
    try {
        // 2. CRITICAL: Image Buffer को Gemini-Compatible Format में बदलें
        const base64Image = req.file.buffer.toString('base64');
        const imagePart = {
            inlineData: {
                data: base64Image,
                mimeType: req.file.mimetype 
            }
        };

        // 3. AI Prompt (The Instruction)
        const prompt = `
            आप भारत के कृषि वैज्ञानिक हैं। इस तस्वीर में दिख रही फसल की बीमारी/कीट की पहचान करें।
            अपनी प्रतिक्रिया को केवल तीन हिस्सों में, हिंदी में, प्रदान करें:
            1. **निदान (Diagnosis):** बीमारी का नाम (उदाहरण: गेहूँ में रस्ट रोग)।
            2. **कारण (Cause):** मुख्य कारण (उदाहरण: उच्च आर्द्रता)।
            3. **सुझाव (Remedy):** किसान के लिए तुरंत और सरल उपचार (उदाहरण: मैन्कोजेब का छिड़काव करें)।
            कृपया उत्तर को केवल इन तीन हिस्सों में ही दें।
        `;

        // 4. Gemini API को कॉल करें (Prompt + Image)
        const response = await ai.models.generateContent({
            model: model,
            contents: [imagePart, prompt], // Image और Prompt दोनों भेजें
        });
        
        const rawText = response.text.trim();
        
        // 5. Response को Process करें और Send करें
        res.status(200).json({
            // हम Gemini से आए पूरे टेक्स्ट को फ्रंटएंड पर भेजेंगे
            fullDiagnosis: rawText, 
            message: 'निदान सफलतापूर्वक पूरा हुआ।',
        });

    } catch (error) {
        console.error('❌ Gemini Vision API Error:', error.message);
        res.status(500).json({ message: 'AI सेवा से जुड़ने में विफल। API Key/Service की जाँच करें।' });
    }
};