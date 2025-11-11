import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { LogOut, User, MapPin, Leaf, Phone, Calendar, Mail } from 'lucide-react';

const getUserData = () => JSON.parse(localStorage.getItem('user'));

const DetailBlock = ({ icon: Icon, label, value }) => (
    <div className="flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm border border-gray-100">
        <Icon className="text-green-600 flex-shrink-0" size={20} />
        <div className="flex flex-col">
            <span className="text-xs font-medium text-gray-500 uppercase">{label}</span>
            <span className="text-base font-semibold text-gray-800 break-words">{value || "उपलब्ध नहीं"}</span>
        </div>
    </div>
);


const SettingsPage = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(getUserData());

    const handleLogout = () => {
        localStorage.clear(); 
        navigate('/login');
    };

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    if (!user) return <div className="p-10">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">
            <div className="max-w-5xl mx-auto space-y-8">
                
                <button 
                    onClick={() => navigate('/dashboard')} 
                    className="flex items-center space-x-2 text-green-700 font-medium hover:text-green-900 transition"
                >
                    <ChevronLeft size={20} />
                    <span>डैशबोर्ड पर वापस जाएँ</span>
                </button>

                <h1 className="text-4xl font-extrabold text-gray-900 border-b pb-4">किसान प्रोफ़ाइल सेटिंग्स</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-2xl space-y-6 flex flex-col items-center">
                        
                        {user.profilePicture ? (
                            <img src={user.profilePicture} alt="Profile" className="w-28 h-28 rounded-full object-cover border-4 border-green-600 shadow-xl" />
                        ) : (
                            <div className="w-28 h-28 rounded-full bg-green-600 flex items-center justify-center text-white font-extrabold text-5xl border-4 border-white shadow-xl">
                                {user.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
                            </div>
                        )}
                        <h2 className="text-2xl font-bold text-gray-900">{user.fullName || 'किसान साथी'}</h2>
                        <p className="text-md text-gray-600">{user.email}</p>
                        
                        <button 
                                onClick={() => navigate('/complete-profile')} 
                                className="w-full py-2 flex items-center justify-center space-x-2 bg-blue-700 text-white font-semibold rounded-lg hover:bg-green-700 transition shadow-md"
                            >
                                {/* <Edit size={18} /> */}
                                <span>प्रोफ़ाइल एडिट करें</span>
                        </button>

                        <button
                            onClick={handleLogout}
                            className="w-full py-3 mt-4 flex items-center justify-center space-x-2 bg-blue-700 text-white font-semibold rounded-lg hover:bg-green-700 transition shadow-md"
                        >
                            <LogOut size={20} />
                            <span>अकाउंट से लॉगआउट करें</span>
                        </button>
                    </div>

                    <div className="lg:col-span-2 space-y-8">
                        
                        <div className="p-6 bg-white rounded-xl shadow-lg border-l-4 border-blue-500">
                            <h3 className="text-xl font-bold text-blue-700 border-b pb-2 mb-4">संपर्क और व्यक्तिगत विवरण</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <DetailBlock icon={Phone} label="मोबाइल नंबर" value={user.mobileNumber} />
                                <DetailBlock icon={Calendar} label="जन्म तिथि" value={user.dateOfBirth ? new Date(user.dateOfBirth).toLocaleDateString() : 'N/A'} />
                                <DetailBlock icon={MapPin} label="गाँव" value={user.village} />
                                <DetailBlock icon={MapPin} label="पिन कोड" value={user.pinCode} />
                            </div>
                        </div>

                        <div className="p-6 bg-white rounded-xl shadow-lg border-l-4 border-green-500">
                            <h3 className="text-xl font-bold text-green-700 border-b pb-2 mb-4">खेती का विवरण</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <DetailBlock icon={Leaf} label="मिट्टी का प्रकार" value={user.soilType} />
                                <DetailBlock icon={Leaf} label="सिंचाई का तरीका" value={user.irrigationMethod} />
                                <DetailBlock icon={MapPin} label="राज्य / देश" value={`${user.state}, ${user.country}`} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;