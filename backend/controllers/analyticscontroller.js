// backend/controllers/analyticsController.js

import axios from 'axios';
import User from '../models/User.js';

const FORECAST_API_URL = 'https://api.openweathermap.org/data/2.5/forecast/daily';
const getPastTimestamp = (daysAgo) => {
    return Math.floor((Date.now() - (daysAgo * 24 * 60 * 60 * 1000)) / 1000);
};

export const getWeatherHistory = async (req, res) => {
    const userId = req.user.id; 
    
    try {
        const apiKey = process.env.OPENWEATHER_API_KEY;
        const userLat = 28.7041; // Default or saved Lat
        const userLon = 77.1025; 
        
        // Step 1: 5-दिन के पूर्वानुमान के लिए API कॉल करें (यह फ्री है)
        const forecastUrl = `${FORECAST_API_URL}?lat=${userLat}&lon=${userLon}&cnt=7&appid=${apiKey}&units=metric`;
        
        const forecastResponse = await axios.get(forecastUrl);
        const forecastData = forecastResponse.data.list; // 7-दिन का पूर्वानुमान

        // Step 2: डेटा को Process करें
        const rainThreshold = 5; // 5 mm से ज़्यादा बारिश को "Yes" मानेंगे

        const historicalReport = forecastData.slice(0, 5).map((data, index) => { // केवल अगले 5 दिन
            const rainfall = data.rain || 0; // बारिश की मात्रा
            const isRainyDay = rainfall >= rainThreshold;
            
            return {
                day: index + 1,
                // dt का उपयोग करके date format करें
                date: new Date(data.dt * 1000).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
                rainfall: parseFloat(rainfall.toFixed(1)),
                isRainyDay: isRainyDay,
                temp: data.temp.day.toFixed(1) // दिन का तापमान
            };
        });

        res.status(200).json({
            historicalReport,
            message: "अगले 5 दिनों का मौसम पूर्वानुमान सफलतापूर्वक प्राप्त किया गया।"
        });

    } catch (error) {
        console.error("Weather Forecast API Error (Check URL/Key):", error.response?.data || error.message);
        res.status(500).json({ message: 'मौसम पूर्वानुमान लोड करने में विफल। (Free Tier Limit Reached)' });
    }
};