// src/components/QuickAction.jsx

import React, { useState } from 'react';
import axios from 'axios';

export default function QuickActions({ onRefreshMetrics }) { 
    const [isIrrigationOn, setIsIrrigationOn] = useState(false);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const toggleIrrigation = async () => {
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:3000/api/farm/irrigation/toggle', { isIrrigationOn: !isIrrigationOn }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setIsIrrigationOn(prev => !prev);
        } catch (error) {
            console.error("Error toggling irrigation:", error);
            alert("सिंचाई कंट्रोल करने में विफल।");
        }
    };
    
    const refreshSensors = async () => {
        setIsRefreshing(true);
        try {
            const token = localStorage.getItem('token');
            
            await axios.post('http://localhost:3000/api/farm/metrics/refresh', {}, {
                 headers: { Authorization: `Bearer ${token}` }
            });

            if (onRefreshMetrics) {
                await onRefreshMetrics(); 
            }

        } catch (error) {
            console.error("Error refreshing sensors:", error);
            alert("डेटा रीफ़्रेश करने में विफल।");
        } finally {
            setIsRefreshing(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
<h2 className="text-xl font-semibold mb-4 text-gray-800">त्वरित कार्य</h2>            
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <span className="text-gray-700">सिंचाई शुरू करें</span>
                    <label htmlFor="irrigation-toggle" className="flex items-center cursor-pointer">
                        <div className="relative">
                            <input 
                                type="checkbox" 
                                id="irrigation-toggle" 
                                className="sr-only" 
                                checked={isIrrigationOn} 
                                onChange={toggleIrrigation} 
                            />
                            <div className={`block w-12 h-7 rounded-full transition-colors ${isIrrigationOn ? 'bg-green-600' : 'bg-gray-400'}`}></div>
                            <div className={`dot absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition transform ${isIrrigationOn ? 'translate-x-5' : 'translate-x-0'}`}></div>
                        </div>
                    </label>
                </div>
                
               <div className="flex items-center justify-between">
                    <span className="text-gray-700">सभी सेंसर रीफ़्रेश करें</span>
                    <button 
                        onClick={refreshSensors} 
                        className="px-4 py-1.5 text-sm bg-blue-500 text-white rounded-md font-semibold hover:bg-blue-600 transition"
                    >
                        रीफ़्रेश करें
                    </button>
                </div>
                </div>
            </div>
       
    );
};