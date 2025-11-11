// src/components/Header.jsx

import React, { useState } from 'react'; 
import { useNavigate } from 'react-router-dom'; 
import { MessageSquareText, User } from 'lucide-react'; 


export default function Header({ user }) { 
    const navigate = useNavigate(); 
    
    
    const handleProfileClick = () => {
        navigate('/settings');
    };
    
    const handleChatClick = () => {
        navigate('/chatbox'); 
    };
    
   
    return (
        <header className="bg-white p-4 rounded-lg shadow-xl flex items-center justify-between sticky top-0 z-10">
           
            <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-lg">
                    S
                </div>
                <h1 className="text-xl font-bold text-green-700">Smart Farming</h1>
            </div>
            
            
            <div className="flex items-center space-x-4">
                
               
                <button 
                    onClick={handleChatClick} 
                    className="p-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-green-600 transition"
                >
                    <MessageSquareText size={24} />
                </button>
                
                <button onClick={handleProfileClick} className="w-10 h-10 rounded-full cursor-pointer transition transform hover:scale-105 border-2 border-transparent hover:border-green-500">
                    {user && user.profilePicture ? (
                        <img src={user.profilePicture} alt="Profile" className="w-full h-full rounded-full object-cover shadow-md" />
                    ) : (
                        <div className="w-full h-full rounded-full bg-yellow-500/80 flex items-center justify-center text-white font-extrabold text-lg">
                            {user?.fullName ? user.fullName.charAt(0).toUpperCase() : <UserIcon size={20} />}
                        </div>
                    )}
                </button>
            </div>
        </header>
    );
}