// src/components/Header.jsx

import React, { useState } from 'react'; 
import ProfileModal from './ProfileModal'; 

export default function Header({ user }) { 
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleProfileClick = () => {
        setIsModalOpen(true);

    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    return (
        <>
            <header className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-between ">
                {/* logo and app name */}
                <div className="flex items-center space-x-3">
                    {/* app logo placeholder */}
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold">
                        S
                    </div>
                    <h1 className="text-xl font-bold text-gray-800">Smart farming</h1>
                </div>
                
                <div className="flex items-center space-x-4">
                    {/* msg icon */}
                    <button className="text-gray-500 hover:text-gray-700 transition">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                        </svg>
                    </button>
                    {/* profile icon */}
                    <button onClick={handleProfileClick} className="w-10 h-10 rounded-full flex items-center justify-center">
                        {user && user.profilePicture ? (
                            <img src={user.profilePicture} alt="User Profile" className="w-full h-full rounded-full object-cover" />
                        ) : (
                            <div className="w-full h-full rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-semibold text-lg">
                                {user && user.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
                            </div>
                        )}
                    </button>
                </div>
            </header>

     <ProfileModal user={user} isOpen={isModalOpen} onClose={handleCloseModal} />

        </>
    );
}