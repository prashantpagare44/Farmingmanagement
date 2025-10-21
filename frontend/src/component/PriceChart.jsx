// src/components/PriceChart.jsx

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PriceChart = ({ data, currentPrice, mandiName, cropName }) => {
    // यदि डेटा खाली है, तो एक खाली संदेश दिखाएँ
    if (!data || data.length === 0) {
        return <p className="text-gray-500 text-center p-8">चार्ट डेटा लोड हो रहा है या उपलब्ध नहीं है।</p>;
    } 
    
    // वर्तमान मूल्य सेट करें
    const latestPrice = currentPrice || data[data.length - 1]?.price || 'N/A';
    const maxPrice = Math.max(...data.map(item => item.price));

    return (
        <div className="w-full">
            {/* वर्तमान मूल्य प्रदर्शन */}
            <div className="mb-4 text-center">
                <h3 className="text-xl font-bold text-green-600">{cropName} का वर्तमान भाव</h3>
                <p className="text-3xl font-extrabold text-gray-800">₹{latestPrice}</p>
                <p className="text-sm text-gray-500">({mandiName} मंडी में)</p>
            </div>
            
            {/* चार्ट कंटेनर */}
            <ResponsiveContainer width="100%" height={300}>
                <LineChart
                    data={data}
                    margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis 
                        dataKey="date" 
                        tickFormatter={(tick) => new Date(tick).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} 
                        style={{fontSize: '10px'}} 
                    />
                    <YAxis domain={[0, maxPrice + maxPrice * 0.1]} style={{fontSize: '12px'}} />
                    <Tooltip 
                        labelFormatter={(label) => new Date(label).toLocaleDateString()}
                        formatter={(value) => [`₹${value}`, 'मूल्य']}
                    />
                    <Line type="monotone" dataKey="price" stroke="#10B981" strokeWidth={2} dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default PriceChart;