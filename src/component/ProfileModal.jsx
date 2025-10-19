// src/components/ProfileModal.jsx

import React from 'react';

const ProfileModal = ({ user, isOpen, onClose }) => {

    if (!isOpen || !user) return null;

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full relative">
                <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-2xl font-bold">
                    &times;
                </button>
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">प्रोफ़ाइल विवरण</h2>
                    <div className="flex justify-center mb-4">
                        {user.profilePicture ? (
                            <img src={user.profilePicture} alt="User Profile" className="w-24 h-24 rounded-full object-cover border-4 border-green-500" />
                        ) : (
                            <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-semibold text-4xl border-4 border-green-500">
                                {user.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
                            </div>
                        )}
                    </div>
                    <p className="text-lg font-semibold mb-1">नाम: {user.fullName || 'N/A'}</p>
                    <p className="text-gray-600">ईमेल: {user.email || 'N/A'}</p>
                    <p className="text-gray-600">मोबाइल: {user.mobileNumber || 'N/A'}</p>
                    <p className="text-gray-600">जन्म तिथि: {user.dateOfBirth ? new Date(user.dateOfBirth).toLocaleDateString() : 'N/A'}</p>
                    <p className="text-gray-600">गाँव: {user.village || 'N/A'}</p>
                    <p className="text-gray-600">देश: {user.country || 'N/A'}</p>
                    <p className="text-gray-600">राज्य: {user.state || 'N/A'}</p>
                    <p className="text-gray-600">पिन कोड: {user.pinCode || 'N/A'}</p>
                    <p className="text-gray-600">मिट्टी का प्रकार: {user.soilType || 'N/A'}</p>
                    <p className="text-gray-600">सिंचाई का तरीका: {user.irrigationMethod || 'N/A'}</p>
                </div>
            </div>
        </div>
    );
};

export default ProfileModal;