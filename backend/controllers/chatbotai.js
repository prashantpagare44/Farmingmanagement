import { GoogleGenAI } from '@google/genai';
const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

const model = "gemini-2.5-flash";

const systemInstruction = `आप एक विशेषज्ञ कृषि सलाहकार हैं। आपका कार्य भारतीय किसानों को उनकी फसलों, मिट्टी, कीटों और मौसम के बारे में सटीक, स्थानीय और हिंदी भाषा में सलाह देना है। केवल कृषि से संबंधित प्रश्नों का उत्तर दें। यदि प्रश्न कृषि से संबंधित नहीं है, तो विनम्रता से कहें कि आप केवल खेती में मदद कर सकते हैं।`;

export const aiQuery = async (req, res) => {
    const { query } = req.body;
    
    if (!query) {
        return res.status(400).json({ message: 'कृपया प्रश्न प्रदान करें।' });
    }

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: [{ role: "user", parts: [{ text: query }] }],
            config: {
                systemInstruction: systemInstruction,
            },
        });
        
        const geminiResponseText = response.text;
        
        res.json({ response: geminiResponseText });

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        res.status(500).json({ message: 'AI सलाहकार से जुड़ने में आंतरिक सर्वर त्रुटि।' });
    }
};

