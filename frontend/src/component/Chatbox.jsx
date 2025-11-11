// src/pages/Chatbox.jsx (Final Working Code)

import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Send, CornerDownLeft, Bot, X, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // useNavigate hook

export default function Chatbox() {
    const [messages, setMessages] = useState([
        { sender: 'bot', text: 'नमस्ते! मैं आपका Smart Farming सहायक हूँ। फसल, मिट्टी या मौसम के बारे में कोई भी प्रश्न पूछें!' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate(); 
    const messagesEndRef = useRef(null);

    // Scroll to bottom logic
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);
    
    // API Call Logic
    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMessage = input.trim();
        const token = localStorage.getItem('token');
        
        setMessages(prev => [...prev, { sender: 'user', text: userMessage }]);
        setInput('');
        setLoading(true);

        try {
            // ✅ Fix: URL अब /api/ai/chatbot है
            const response = await axios.post('http://localhost:3000/api/ai/chatbot', 
                { query: userMessage },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            const botResponse = response.data.response;
            
            setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);

        } catch (error) {
            console.error("Gemini API Error:", error);
            setMessages(prev => [...prev, { 
                sender: 'bot', 
                text: 'क्षमा करें, AI सलाहकार से जुड़ने में कोई त्रुटि हुई। कृपया दोबारा प्रयास करें।' 
            }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            
            <div className="flex justify-between items-center p-4 border-b bg-green-600 text-white shadow-md flex-shrink-0">
                <div className="flex items-center space-x-3">
                    <button onClick={() => navigate('/dashboard')} className="p-1 rounded-full hover:bg-green-700 transition">
                        <ArrowLeft size={24} />
                    </button>
                    <Bot size={24} /> 
                    <h2 className="text-xl font-bold">कृषि सहायक AI</h2>
                </div>
            </div>

            <div className="flex-grow p-4 space-y-4 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 120px)' }}>
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs md:max-w-md p-3 rounded-xl shadow-sm ${
                            msg.sender === 'user' 
                                ? 'bg-blue-100 text-gray-800 rounded-br-md ml-4' 
                                : 'bg-gray-200 text-gray-800 rounded-tl-md mr-4'
                        }`}>
                            <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                        </div>
                    </div>
                ))}
                
                <div ref={messagesEndRef} />
            </div>

            
            <form onSubmit={handleSendMessage} className="p-4 border-t flex space-x-2 bg-white flex-shrink-0">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="अपनी कृषि समस्या यहाँ लिखें..."
                    className="flex-grow p-3 border border-gray-300 rounded-full focus:ring-green-500 focus:border-green-500 transition"
                    disabled={loading}
                />
                <button
                    type="submit"
                    className="bg-green-600 text-white p-3 rounded-full hover:bg-green-700 transition disabled:opacity-50"
                    disabled={loading || !input.trim()}
                >
                    {loading ? <CornerDownLeft size={24} /> : <Send size={24} />}
                </button>
            </form>
        </div>
    );
}