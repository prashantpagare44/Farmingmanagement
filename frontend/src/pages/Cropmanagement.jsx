// src/pages/CropManagementPage.jsx

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, PlusCircle } from 'lucide-react';

const CropManagementPage = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const [crops, setCrops] = useState([]);
    const [loading, setLoading] = useState(true);

    // --- Data Fetching Logic ---
    const fetchUserCrops = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:3000/api/crop/list', { 
                headers: { Authorization: `Bearer ${token}` }
            });
            setCrops(response.data.crops || []); 
        } catch (error) {
            console.error("Error fetching crop list:", error);
            setCrops([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUserCrops();
    }, []);

    // --- Add New Crop Logic ---
    const onAddCrop = async (data) => {
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:3000/api/crop/add', data, { 
                headers: { Authorization: `Bearer ${token}` }
            });
            alert('फसल सफलतापूर्वक जोड़ दी गई!');
            reset();
            fetchUserCrops(); // List को refresh करें
        } catch (error) {
            alert(error.response?.data?.message || 'फसल जोड़ने में विफल।');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                
                {/* Back Button */}
                <div onClick={() => navigate('/dashboard')} className="mb-6 flex items-center space-x-2 text-lg font-medium text-green-700 cursor-pointer">
                    <ChevronLeft size={20} />
                    <span>फसल प्रबंधन</span>
                </div>

                {/* 1. Add New Crop Form */}
                <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-green-500">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center space-x-2">
                        <PlusCircle size={24} /> <span>नयी फसल जोड़ें</span>
                    </h2>
                    <form onSubmit={handleSubmit(onAddCrop)} className="grid grid-cols-3 gap-4">
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700">फसल का नाम</label>
                            <input type="text" placeholder="जैसे: गेहूँ" {...register("name", { required: true })} className="w-full border p-2 rounded-md mt-1" />
                           
                        </div>
                       
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700">बुवाई की तिथि</label>
                            <input type="date" {...register("plantingDate", { required: true })} className="w-full border p-2 rounded-md mt-1" />
                            {/* ... errors ... */}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">खेत का साइज़ (एकड़)</label>
                            <input type="number" step="0.1" placeholder="जैसे: 5.5" {...register("acreage", { required: true, valueAsNumber: true })} className="w-full border p-2 rounded-md mt-1" />
                            {errors.acreage && <span className="text-red-500 text-xs">ज़रूरी</span>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">अपेक्षित कटाई तिथि</label>
                            <input type="date" {...register("expectedHarvestDate")} className="w-full border p-2 rounded-md mt-1" />
                        </div>
                        <div className="col-span-2 mt-2">
                            <label className="block text-sm font-medium text-gray-700">बीज की किस्म / टिप्पणी</label>
                            <textarea {...register("seedVariety")} placeholder="जैसे: HD 3086" className="w-full border p-2 rounded-md mt-1"></textarea>
                        </div>

                        <div className="flex items-end">
                            <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md font-semibold hover:bg-green-700">
                                फसल जोड़ें
                            </button>
                        </div>
                    </form>
                </div>

                {/* 2. Current Crop List Display */}
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">वर्तमान में बोई गई फसलें ({crops.length})</h2>
                    {loading ? (
                        <p className="text-gray-500">फसलों की सूची लोड हो रही है...</p>
                    ) : crops.length === 0 ? (
                        <p className="text-gray-500">आपने अभी तक कोई फसल नहीं जोड़ी है।</p>
                    ) : (
                        <div className="space-y-3">
                            {crops.map(crop => (
                                <CropItem key={crop._id} crop={crop} />
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

const CropItem = ({ crop }) => {
    // Logic to calculate days since planting
    const planting = new Date(crop.plantingDate);
    const today = new Date();
    const timeDiff = today.getTime() - planting.getTime();
    const daysSince = Math.ceil(timeDiff / (1000 * 3600 * 24));

    return (
        <div className="flex justify-between items-center p-4 border-b last:border-b-0">
            <div>
                <p className="font-semibold text-lg text-gray-800">{crop.name}</p>
                <p className="text-sm text-gray-500">बुवाई की तिथि: {planting.toLocaleDateString()}</p>
            </div>
            <div className="text-right">
                <p className="text-lg font-bold text-green-600">{daysSince} दिन</p>
                <p className="text-xs text-orange-500">अगला कार्य जल्द ही</p>
            </div>
        </div>
    );
};


export default CropManagementPage;