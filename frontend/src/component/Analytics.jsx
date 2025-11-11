// frontend/src/components/analytics/WeatherHistoryChart.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const WeatherHistoryChart = ({ historyData }) => {
    // const [historyData, setHistoryData] = useState([]);
    const [error, setError] = useState(null);

//     useEffect(() => {
//     const fetchWeatherHistory = async () => {
//         try {
//             const token = localStorage.getItem('token');
//             if (!token) return;

//             //  CRITICAL FIX: Cache busting के लिए random query जोड़ें
//             const randomQuery = `?cachebuster=${Math.random()}`;

//             const { data } = await axios.get(`/api/analytics/weather-history${randomQuery}`, {
//                 headers: { Authorization: `Bearer ${token}` }
//             });
            
//             setHistoryData(data.historicalReport);
//             setLoading(false);
//         } catch (err) {
//             // ...
//         }
//     };

//     fetchWeatherHistory();
// }, []);

   
  
    // Chart Data को प्रोसेस करें (Bar का रंग isRainyDay के आधार पर)
   const processedData = historyData && historyData.length > 0 ? historyData.map(item => ({
        // ... processing logic ...
        color: item.isRainyDay ? '#4CAF50' : '#2196F3',
        // ...
    })) : [];

    
      if (error) {
        return <div className="p-6 text-center text-red-500 font-semibold">{error}</div>;
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
            <h2 className="text-xl font-bold mb-4 text-gray-800">पिछले 5 दिनों की बारिश रिपोर्ट 🌧️</h2>
            <p className="text-sm text-gray-600 mb-4">बारिश (5mm+) वाले दिनों को हरे रंग में दर्शाया गया है।</p>
            
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={processedData} margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
                    <XAxis dataKey="date" stroke="#666" />
                    <YAxis 
                        label={{ value: 'बारिश (mm)', angle: -90, position: 'insideLeft', fill: '#666' }} 
                        stroke="#666"
                    />
                    <Tooltip 
                        formatter={(value, name, props) => [`${value} mm`, 'बारिश की मात्रा']} 
                        labelFormatter={(label) => `तारीख: ${label}`}
                    />
                    
                    {/* Bar को dynamic color देने के लिए */}
                    <Bar dataKey="rainfall">
                        {
                            processedData.map((entry, index) => (
                                <Bar key={`bar-${index}`} fill={entry.color} />
                            ))
                        }
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default WeatherHistoryChart;