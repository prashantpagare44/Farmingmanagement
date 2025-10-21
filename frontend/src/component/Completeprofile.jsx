// src/components/CompleteProfile.jsx

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { User, Phone, Calendar, MapPin, Globe, Compass, Droplet, Sun, Code, Image as ImageIcon, Check } from 'lucide-react';

const CompleteProfile = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const token = queryParams.get('token');
        if (token) {
            localStorage.setItem('token', token);
            navigate(location.pathname, { replace: true });
        }
    }, [location.search, navigate]);

    const onSubmit = async (data) => {
        try {
            const token = localStorage.getItem('token');
            
            if (!token) {
                alert("Please log in to complete your profile.");
                navigate('/login');
                return;
            }

            const formData = new FormData();
            for (const key in data) {
                if (key === 'profilePicture' && data[key] && data[key].length > 0) {
                    formData.append(key, data[key][0]);
                } else if (key !== 'profilePicture') {
                    formData.append(key, data[key]);
                }
            }
            
            const response = await axios.post('http://localhost:3000/api/auth/complete-profile', formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            localStorage.setItem('user', JSON.stringify(response.data.user)); 

            alert('प्रोफ़ाइल सफलतापूर्वक पूरी हुई!');
            navigate('/dashboard');
            
        } catch (error) {
        // ✅ Fix: यहाँ त्रुटि को ठीक किया गया है
        console.error(
          "Detailed Backend Error:", 
          error.response?.data?.details || error.response?.data?.message || error.message
        );
        
        // ✅ Alert को भी अधिक जानकारी दें
        alert(
          'प्रोफ़ाइल अपडेट करने में विफल। ' + 
          (error.response?.data?.message || '')
        );
    }
    };

    const InputField = ({ label, name, type = "text", icon, register, errors, options }) => (
        <div>
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
                {label}
            </label>
            <div className="relative rounded-md shadow-sm">
                {icon && <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    {icon}
                </div>}
                {type === "select" ? (
                    <select
                        id={name}
                        {...register(name, { required: true })}
                        className={`block w-full pl-10 pr-3 py-2 border ${errors[name] ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-green-500 focus:border-green-500 sm:text-sm transition-all duration-200`}
                    >
                        {options.map((option, index) => (
                            <option key={index} value={option.value}>{option.label}</option>
                        ))}
                    </select>
                ) : (
                    <input
                        type={type}
                        id={name}
                        {...register(name, { required: true })}
                        className={`block w-full ${icon ? 'pl-10' : 'pl-3'} pr-3 py-2 border ${errors[name] ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-green-500 focus:border-green-500 sm:text-sm transition-all duration-200`}
                    />
                )}
            </div>
            {errors[name] && <span className="text-red-500 text-xs mt-1 block">यह फ़ील्ड ज़रूरी है।</span>}
        </div>
    );

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 p-6">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-4xl">
                <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
                    अपनी प्रोफ़ाइल पूरी करें ✨
                </h2>
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                        {/* Left Column */}
                        <div>
                            <h3 className="text-xl font-semibold border-b-2 border-green-500 pb-2 mb-4 text-gray-700">व्यक्तिगत जानकारी</h3>
                            <div className="space-y-4">
                                <InputField label="पूरा नाम" name="fullName" icon={<User size={18} />} register={register} errors={errors} />
                                <InputField label="मोबाइल नंबर" name="mobileNumber" icon={<Phone size={18} />} register={register} errors={errors} />
                                <InputField label="जन्मतिथि" name="dateOfBirth" type="date" icon={<Calendar size={18} />} register={register} errors={errors} />
                            </div>
                            
                            <h3 className="text-xl font-semibold border-b-2 border-green-500 pb-2 mt-8 mb-4 text-gray-700">कृषि-संबंधी जानकारी</h3>
                            <div className="space-y-4">
                                <InputField 
                                    label="मिट्टी का प्रकार" 
                                    name="soilType" 
                                    type="select" 
                                    icon={<Droplet size={18} />}
                                    register={register} 
                                    errors={errors} 
                                    options={[
                                        { value: "", label: "चुनें" },
                                        { value: "Loamy", label: "दोमट मिट्टी" },
                                        { value: "Clay", label: "चिकनी मिट्टी" },
                                        { value: "Sandy", label: "रेतीली मिट्टी" },
                                        { value: "Other", label: "अन्य" }
                                    ]}
                                />
                                <InputField 
                                    label="सिंचाई का तरीका" 
                                    name="irrigationMethod" 
                                    type="select" 
                                    icon={<Sun size={18} />}
                                    register={register} 
                                    errors={errors} 
                                    options={[
                                        { value: "", label: "चुनें" },
                                        { value: "Flood", label: "बाढ़ सिंचाई" },
                                        { value: "Channel", label: "नाली सिंचाई" },
                                        { value: "Drip", label: "ड्रिप सिंचाई" },
                                        { value: "Sprinkler", label: "स्प्रिंकलर सिंचाई" },
                                        { value: "Other", label: "अन्य" }
                                    ]}
                                />
                            </div>
                        </div>

                        {/* Right Column */}
                        <div>
                            <h3 className="text-xl font-semibold border-b-2 border-green-500 pb-2 mb-4 text-gray-700">स्थान-संबंधी जानकारी</h3>
                            <div className="space-y-4">
                                <InputField label="गाँव / शहर" name="village" icon={<MapPin size={18} />} register={register} errors={errors} />
                                <InputField label="देश" name="country" icon={<Globe size={18} />} register={register} errors={errors} />
                                <InputField label="राज्य" name="state" icon={<Compass size={18} />} register={register} errors={errors} />
                                <InputField label="पिन कोड" name="pinCode" icon={<Code size={18} />} register={register} errors={errors} />
                            </div>
                              <div>
                <label className="block text-sm font-medium text-gray-700">Country Code</label>
                <input type="text" {...register("countryCode", { required: true })} className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
                {errors.countryCode && <span className="text-red-500 text-xs">यह फ़ील्ड ज़रूरी है।</span>}
            </div>

                            <div className="mt-8">
                                <h3 className="text-xl font-semibold border-b-2 border-green-500 pb-2 mb-4 text-gray-700">प्रोफ़ाइल तस्वीर</h3>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        तस्वीर अपलोड करें (PNG/JPG)
                                    </label>
                                    <input 
                                        type="file" 
                                        {...register("profilePicture")} 
                                        className="mt-1 block w-full text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100 transition-all duration-200" 
                                        accept=".png, .jpg, .jpeg" 
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-green-600 text-white font-bold py-3 rounded-md shadow-lg hover:bg-green-700 transition-colors duration-200 flex items-center justify-center space-x-2 mt-8"
                    >
                        <span>प्रोफ़ाइल पूरी करें</span>
                        <Check size={20} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CompleteProfile;