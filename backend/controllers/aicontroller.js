
import { GoogleGenAI } from '@google/genai'
import dotenv from 'dotenv';
dotenv.config(); 

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const model = "gemini-2.5-flash";

function base64ToGenerativePart(base64Data, mimeType) {
    return {
        inlineData: {
            data: base64Data, 
            mimeType,        
        },
    };
}

export const diagnoseCrop = async (req, res) => {
    const { base64Image, mimeType, cropName } = req.body;
    
    if (!base64Image || !mimeType) {
        return res.status(400).json({ message: 'कृपया तस्वीर और MIME प्रकार प्रदान करें।' });
    }

    try {
        // const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);
        const imagePart = base64ToGenerativePart(base64Image, mimeType);
        
        const systemInstruction = `आप एक विशेषज्ञ कृषि रोग विशेषज्ञ (Agri-Pathologist) हैं। आपका कार्य: 1. दी गई फसल की तस्वीर का विश्लेषण करें। 2. बीमारी का नाम (हिंदी और अंग्रेजी में) पहचानें। 3. बीमारी के कारण बताएं। 4. इसके निवारण (रोकथाम और उपचार) के लिए सरल, प्रभावी रासायनिक और जैविक उपाय हिंदी में बिंदुवार (bullet points) दें।`;
        
        const prompt = `इस ${cropName} की फसल की तस्वीर का विश्लेषण करें और विस्तृत निदान (Diagnosis) और उपचार (Treatment) प्रदान करें।`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash", 
            contents: [{ 
                role: "user", 
                parts: [
                    imagePart, 
                    { text: prompt } 
                ] 
            }],
            config: {
                systemInstruction: systemInstruction,
            },
        });
        
        const geminiResponseText = response.text;
        
        res.json({ diagnosis: geminiResponseText });

    } catch (error) {
        console.error("Gemini Multi-modal API Error:", error);
        res.status(500).json({ message: 'तस्वीर का विश्लेषण करने में आंतरिक सर्वर त्रुटि।', error: error.message });
    }
};