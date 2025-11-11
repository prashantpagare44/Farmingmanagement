// src/components/SignupForm.js

import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, Lock, User, Check, Tractor } from 'lucide-react'; 

const SignupForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const onSubmit = async (data) => {
        try {
            const response = await axios.post('http://localhost:3000/api/auth/register', data);
            console.log(response.data);
            alert(t('registration_successful_message'));
            navigate('/login');
        } catch (error) {
            alert(t(error.response?.data?.message) || t('registration_failed_message'));
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-500 p-4">
            <div className="relative z-10 w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

                
                <div className="p-8 lg:p-12 flex flex-col justify-center text-white bg-gradient-to-br from-green-500 to-emerald-700">
                    <div className="flex items-center space-x-2 mb-4">
                        <Tractor size={48} />
                        <h2 className="text-4xl font-extrabold tracking-wide">किसान साथी</h2>
                    </div>
                    <h1 className="text-3xl font-bold mb-4">
                        {t("आपका खेत, हमारा समाधान")}
                    </h1>
                    <p className="text-base font-light mb-6">
                        {t('स्मार्ट खेती के लिए साइनअप करें और अपने खेत का प्रबंधन आसान बनाएं। विशेषज्ञ सलाह, मौसम के अपडेट, और फसल ट्रैकिंग सब कुछ एक ही जगह पर पाएं।')}
                    </p>
                    <ul className="space-y-3">
                        <li className="flex items-center space-x-3">
                            <Check size={20} className="text-white flex-shrink-0" />
                            <span className="text-sm">{t('फ़सल विश्लेषण और सलाह') }</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Check size={20} className="text-white flex-shrink-0" />
                            <span className="text-sm">{t('वास्तविक समय में मौसम की जानकारी') }</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Check size={20} className="text-white flex-shrink-0" />
                            <span className="text-sm">{t("आसान खेत प्रबंधन")}</span>
                        </li>
                    </ul>
                </div>

                
                <div className="p-8 lg:p-12">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
                        {t('create_account')}
                    </h2>
                    <p className="text-center text-gray-600 mb-6">
                        {t('हमारे कृषि समुदाय में शामिल हों') }
                    </p>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* Email Field */}
                        <div className="relative">
                            <label className="block text-sm font-medium text-gray-700 mb-1">{t('email')}</label>
                            <Mail className="absolute left-3 top-9 text-gray-400" size={20} />
                            <input
                                type="email"
                                placeholder={t('email_placeholder')}
                                className="pl-10 block w-full px-4 py-2.5 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                                {...register("email", {
                                    required: t('email_required_error'),
                                    pattern: {
                                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                                        message: t('invalid_email_error')
                                    }
                                })}
                            />
                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Password Field */}
                        <div className="relative">
                            <label className="block text-sm font-medium text-gray-700 mb-1">{t('password_label')}</label>
                            <Lock className="absolute left-3 top-9 text-gray-400" size={20} />
                            <input
                                type="password"
                                placeholder={t('password_placeholder')}
                                className="pl-10 block w-full px-4 py-2.5 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                                {...register("password", {
                                    required: t('password_required_error'),
                                    minLength: {
                                        value: 8,
                                        message: t('password_length_error')
                                    },
                                    pattern: {
                                        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                                        message: t('password using first letter capital and one special character')
                                    }
                                })}
                            />
                            {errors.password && (
                                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                            )}
                        </div>

                        {/* Signup Button */}
                        <button
                            type="submit"
                            className="w-full py-3 px-4 rounded-xl text-white font-semibold text-lg bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-md transform hover:scale-105 transition-transform duration-200"
                        >
                            {t('signup_button')}
                        </button>
                    </form>

                    {/* Login Redirect */}
                    <div className="text-center mt-6">
                        <p className="text-gray-700">
                            {t('already_have_account') || 'पहले से ही एक अकाउंट है?'}{' '}
                            <button
                                type="button"
                                className="text-green-600 hover:underline font-semibold"
                                onClick={() => navigate('/login')}
                            >
                                {t('login_button')}
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignupForm;