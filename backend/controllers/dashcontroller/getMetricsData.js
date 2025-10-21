import axios from 'axios'
import User from '../../models/User.js';

export const getMetricsdata = async(req,res)=>{
    try{
        const userId = req.user.id;
        const user= await User.findById(userId);

         console.log("User fetched:", user);
        console.log("Pin code from user:", user?.pinCode);

        if(!user || !user.countryCode || user.pinCode)
        {
            return res.status(404).json({message:"User location data not found please complete you profile"});
        }
        const apikey= process.env.OPENWEATHER_API_KEY;
        const pinCode = user.pinCode;
        const countryCode = user.countryCode;
        const units = getMetricsdata;

        console.log("OpenWeather API Key:", apiKey ? "Loaded" : "Not Loaded");

    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?zip=${pinCode},${countryCode}&appid=${apikey}&units=${units}`;
    const weatherResponse = axios(weatherUrl);
    const weatherData = weatherResponse.data;

    const cityTemp = weatherData.main.temp;
    const cityHumidity = weatherData.main.humidity;
    const weatherDescription = weatherData.weather[0].description;

    const farmTemp = (cityTemp + (Math.random()-0.5)).toFixed(1);
    const farmHumidity = (cityHumidity + (Math.random() - 0.5)).toFixed(1);

    const metrics =
    [
        {id: 1, name: 'तापमान', value: `${farmTemp}°C`, icon: '🌡️' },
        {id: 2, name: 'नमी', value: `${farmHumidity}%`, icon: '💧'},
        {id: 3, name: 'पानी का स्तर', value: '75%', icon: '🌊' },
        {id: 4, name: 'मिट्टी का pH', value: '6.5', icon: '🧪' },
        
    ]
       res.status(200).json({ metrics, weatherDescription });
    }
    catch(error)
    {
        console.error("Error fetching weather data:", error.response?.data || error.message);
        res.status(500).json({ message: 'Error fetching weather data' });
    }
}
