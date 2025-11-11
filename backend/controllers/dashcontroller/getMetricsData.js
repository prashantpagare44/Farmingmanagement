
import axios from 'axios';
import User from '../../models/User.js'; 

export const getMetricsData = async (req, res) => {
    
    
    const userId = req.user.id;
    
    try {
       
        const user = await User.findById(userId);

      
      if (!user || !user.countryCode || !user.pinCode) { 
            return res.status(400).json({ message: 'User location data not found. Please complete your profile.' });
        }
        // console.log(user.countryCode);
        
        const apiKey = process.env.OPENWEATHER_API_KEY;
        const pinCode = user.pinCode;
        const countryCode = user.countryCode;
        const units = 'metric';

        if (!apiKey) {
             return res.status(500).json({ message: 'OPENWEATHER_API_KEY environment variable is not set.' });
        }
        
        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?zip=${pinCode},${countryCode}&appid=${apiKey}&units=${units}`;
        
        const weatherResponse = await axios.get(weatherUrl); 
        const weatherData = weatherResponse.data; 

        const cityTemp = weatherData.main.temp;
        const cityHumidity = weatherData.main.humidity;
        const weatherDescription = weatherData.weather[0].description;

        const farmTemp = (cityTemp + (Math.random() - 0.5)).toFixed(1);
        const farmHumidity = (cityHumidity + (Math.random() - 0.5)).toFixed(1);

        const metrics = [
            {id: 1, name: 'तापमान', value: `${farmTemp}°C`, icon: '🌡️' },
            {id: 2, name: 'नमी', value: `${farmHumidity}%`, icon: '💧'},
            {id: 3, name: 'पानी का स्तर', value: '75%', icon: '🌊' }, 
            {id: 4, name: 'मिट्टी का pH', value: '6.5', icon: '🧪' }, 
        ];
        
        res.status(200).json({ metrics, weatherDescription });
        
    } catch(error) {
        console.error("Dashboard Metrics API Error:", error.response?.data || error.message);
        
        res.status(500).json({ message: 'Error fetching weather data from API.' });
    }
};