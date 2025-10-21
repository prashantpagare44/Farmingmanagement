// src/pages/ForgotPassword.jsx

import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();

    const onSubmit = async (data) => {
        try {
            await axios.post('http://localhost:3000/api/auth/forgot-password', {
                identifier: data.identifier // ✅ यहाँ 'identifier' भेजें
            });
            alert('Password reset link has been sent to your email or WhatsApp.');
            navigate('/login');
        } catch (error) {
            alert(error.response.data.message || 'Error sending reset link.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-bold text-center mb-6">Forgot Password</h2>
                <p className="text-gray-600 text-sm text-center mb-4">
                    Enter your email or mobile number to receive a password reset link.
                </p>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email or Mobile Number</label>
                        <input
                            type="text" // ✅ Type 'text' का उपयोग करें
                            placeholder="e.g., user@example.com or +919876543210"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                            {...register("identifier", { required: "This field is required." })}
                        />
                        {errors.identifier && <p className="text-red-500 text-sm mt-1">{errors.identifier.message}</p>}
                    </div>
                     {/* <div>
                        <label className="block text-sm font-medium text-gray-700">Select Channel</label>
                        <select {...register("channel", { required: true })} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm">
                            <option value="">Select a channel</option>
                            <option value="email">Email</option>
                            <option value="whatsapp">WhatsApp</option>
                        </select>
                        {errors.channel && <p className="text-red-500 text-sm mt-1">Please select a channel.</p>}
                    </div> */}
                    <button
                        type="submit"
                        className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
                    >
                        Send Reset Link
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ForgotPassword;