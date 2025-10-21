// src/components/LoginOptions.js

import React from 'react';
import { useTranslation } from 'react-i18next';
import GoogleButton from 'react-google-button';
import { Leaf, Tractor, CloudSun, BarChart2, MessageSquare, LogIn } from 'lucide-react';

const LoginOptions = () => {
    const { t, i18n } = useTranslation();

    const changeLanguage = (e) => {
        const selectedLanguage = e.target.value;
        i18n.changeLanguage(selectedLanguage);
    };

    const handleManualLogin = () => {
        window.location.href = '/login';
    };

    const handleGoogleLogin = () => {
        window.location.href = 'http://localhost:3000/api/auth/google';
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-teal-100 p-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 max-w-7xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
                {/* Left Section: Marketing & Features */}
                <div className="p-8 lg:p-12 flex flex-col justify-center items-center text-center lg:text-left text-white bg-gradient-to-r from-green-600 to-green-800">
                    <div className="flex items-center space-x-2 mb-4">
                        <Tractor size={48} className="text-white" />
                        <h1 className="text-4xl sm:text-5xl font-extrabold">किसान साथी</h1>
                    </div>
                    <p className="text-lg sm:text-xl font-light mb-8">
                        खेती की प्रगति को सरल बनाएं।
                    </p>
                    <div className="space-y-6 w-full max-w-md mx-auto text-left">
                        <div className="flex items-center space-x-4">
                            <div className="flex-shrink-0">
                                <CloudSun size={32} />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold">स्मार्ट फसल विश्लेषण</h3>
                                <p className="text-sm font-light text-green-100">अपनी मिट्टी, मौसम और क्षेत्र के आधार पर सबसे अच्छी फसल चुनें।</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="flex-shrink-0">
                                <BarChart2 size={32} />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold">फसल प्रबंधन</h3>
                                <p className="text-sm font-light text-green-100">पौधों के विकास को ट्रैक करें और बीमारियों का समय पर पता लगाएं।</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="flex-shrink-0">
                                <MessageSquare size={32} />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold">एक्सपर्ट सलाह</h3>
                                <p className="text-sm font-light text-green-100">कृषि विशेषज्ञों से सीधे चैट करें और तुरंत समाधान पाएं।</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Section: Login Form */}
                <div className="p-8 sm:p-12 flex flex-col justify-center">
                    <div className="text-right mb-6">
                        <select
                            onChange={changeLanguage}
                            value={i18n.language}
                            className="p-2 rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200"
                        >
                            <option value="en">English</option>
                            <option value="hi">हिंदी</option>
                            <option value="gu">ગુજરાતી</option>
                            <option value="ml">माळवी</option>
                            <option value="ta">தமிழ்</option>
                            <option value="fr">Français</option>
                            <option value="ja">日本語</option>
                        </select>
                    </div>

                    <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">{t('slogan')}</h2>

                    <div className="space-y-4">
                        <button
                            onClick={handleManualLogin}
                            className="w-full py-3 px-4 rounded-lg shadow-md text-base font-semibold text-white bg-green-600 hover:bg-green-700 transition-all duration-300 flex items-center justify-center space-x-2"
                        >
                            <LogIn size={20} />
                            <span>{t('login_button')}</span>
                        </button>

                        <div className="relative flex items-center justify-center my-4">
                            <div className="flex-grow border-t border-gray-300"></div>
                            <span className="bg-white px-2 text-sm text-gray-500">{t('or')}</span>
                            <div className="flex-grow border-t border-gray-300"></div>
                        </div>
                        
                        <div className="flex justify-center w-full">
                            <GoogleButton
                                onClick={handleGoogleLogin}
                                label={t('google_login')}
                            />
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <p className="text-sm text-gray-600">
                            {t('new_account')} <a href="/signup" className="text-green-600 font-semibold hover:underline transition-all duration-200">{t('register_here')}</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginOptions;