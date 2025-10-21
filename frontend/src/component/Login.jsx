

import React from 'react';
import { useForm } from 'react-hook-form';
import {Link} from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { Mail, Lock, LogIn, Tractor, Leaf } from 'lucide-react'; // आइकनों को आयात करें

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const onSubmit = async (data) => {
        try {
            const response = await axios.post('http://localhost:3000/api/auth/login', data);
            const { token, user } = response.data;
            
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));

            if (user && user.isProfileComplete) {
                navigate('/dashboard');
            } else {
                navigate('/complete-profile');
            }

            alert('Login successful!');
        } catch (error) {
            alert(error.response?.data?.message || 'Login failed! Check your credentials.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 max-w-5xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
                
                
                <div className="p-8 lg:p-12 flex flex-col justify-center items-center text-center text-white bg-gradient-to-br from-green-600 to-green-800">
                    <div className="flex items-center space-x-2 mb-4">
                        <Tractor size={48} className="text-white" />
                        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-wide">किसान साथी</h1>
                    </div>
                    <p className="text-lg sm:text-xl font-light mb-8">
                        खेती की प्रगति को सरल बनाएं।
                    </p>
                    <div className="space-y-4 text-left">
                        <div className="flex items-center space-x-3">
                            <Leaf size={24} className="text-white flex-shrink-0" />
                            <div>
                                <h3 className="text-xl font-semibold">स्मार्ट फसल प्रबंधन</h3>
                                <p className="text-sm font-light text-green-100">अपनी फसलों की देखभाल और निगरानी को आसान बनाएं।</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3">
                            <LogIn size={24} className="text-white flex-shrink-0" />
                            <div>
                                <h3 className="text-xl font-semibold">त्वरित और सुरक्षित लॉगिन</h3>
                                <p className="text-sm font-light text-green-100">मिनटों में अपने खाते तक पहुँचें।</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Section (Login Form) */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
                        {t('लॉगिन करें')}
                    </h2>
                    <p className="text-center text-gray-600 mb-6">
                        अपने खाते में प्रवेश करें।
                    </p>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* Email Field with Icon */}
                        <div className="relative">
                            <label className="block text-sm font-medium text-gray-700 mb-1">{t('Email')}</label>
                            <Mail className="absolute left-3 top-9 text-gray-400" size={20} />
                            <input
                                type="email"
                                placeholder="आपका ईमेल"
                                className="pl-10 block w-full px-4 py-2.5 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                                {...register("email", { required: "Email is required." })}
                            />
                            {errors.email && <p className="text-red-500 text-sm mt-1">{t('errors.email.message')}</p>}
                        </div>

                        
                        <div className="relative">
                            <label className="block text-sm font-medium text-gray-700 mb-1">{t('Password')}</label>
                            <Lock className="absolute left-3 top-9 text-gray-400" size={20} />
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="pl-10 block w-full px-4 py-2.5 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                                {...register("password", { required: "Password is required." })}
                            />
                            {errors.password && <p className="text-red-500 text-sm mt-1">{t('errors.password.message')}</p>}
                        </div>
                       
                 <div className="">
                    <Link to="/forgot-password" className="font-medium text-blue-600 hover:text-blue-500">
                    Forgot Password
                    </Link>
                 </div>
                        <button
                            type="submit"
                            className="w-full py-3 px-4 rounded-xl text-white font-semibold text-lg bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-md transform hover:scale-105 transition-transform duration-200"
                        >
                            {t('लॉगिन करें')}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-gray-700">
                            खाता नहीं है? <a href="/signup" className="text-green-600 hover:underline font-semibold">यहाँ साइन अप करें</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;