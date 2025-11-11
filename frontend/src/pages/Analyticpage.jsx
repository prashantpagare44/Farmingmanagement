import axios from 'axios'
import React ,{useState,useEffect} from 'react';
import WeatherHistoryChart from '../component/Analytics.jsx'
import { useNavigate } from 'react-router-dom';


const AnalyticsPage = () => {
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAnalyticsData = async () => {
            const token = localStorage.getItem('token');
            
            // ✅ FIX: अगर टोकन नहीं है, तो तुरंत login पर भेजें और API कॉल रोक दें।
            if (!token) {
                navigate('/login'); // अगर आप navigate hook का उपयोग कर रहे हैं
                setLoading(false);
                console.error("Authentication required: Token not found.");
                return; 
            }

            try {
                // 1. Weather History API Call
                const response = await axios.get('http://localhost:3000/api/analytics/weather-history', { 
                    headers: { Authorization: `Bearer ${token}` } 
                });

                setWeatherData(response.data.historicalReport); 
                setLoading(false);
            } catch (err) {
                console.error("Analytics Data Fetch Error:", err.response?.data?.message || err.message);
                
                // 🚨 अगर 401 Unauthorized आया, तो सीधे लॉगिन पर भेज दें
                if (err.response?.status === 401) {
                    alert("आपका सेशन समाप्त हो गया है। कृपया फिर से लॉग इन करें।");
                    navigate('/login'); 
                }
                setLoading(false);
            }
        };
        fetchAnalyticsData();
    }, []);
    if (loading) {
        return <div className="p-6 text-center text-gray-500">Analytics Data Loading...</div>;
    }
    return (
        <div className="container mx-auto p-4 md:p-8">
            <h1 className="text-3xl font-extrabold mb-6 text-green-700 border-b pb-2">फार्म एनालिटिक्स डैशबोर्ड</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* 1. सिंचाई दक्षता रिपोर्ट */}
                <div className="lg:col-span-1">
                  <WeatherHistoryChart historyData={weatherData} />
                </div>
                
                {/* 2. अन्य Analytics Card (जैसे बाज़ार मूल्य अस्थिरता) */}
                {/* <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 h-full">
                        <h2 className="text-xl font-bold mb-4 text-gray-800">बाज़ार मूल्य अस्थिरता (Price Volatility)</h2>
                        <p className="text-gray-600">अगला फ़ीचर जिसे हम यहाँ लागू करेंगे। यहाँ मूल्य चार्ट प्रदर्शित होगा।</p>
                    </div>
                </div> */}

                {/* 3. उपज तुलना */}
                {/* <div className="lg:col-span-2">
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                        <h2 className="text-xl font-bold mb-4 text-gray-800">फसल उपज तुलना (Crop Yield Comparison)</h2>
                        <p className="text-gray-600">यहाँ मिट्टी के प्रकार के आधार पर फ़सलों की लाभप्रदता का चार्ट प्रदर्शित होगा।</p>
                    </div>
                </div> */}

            </div>
        </div>
    );
};

export default AnalyticsPage;