import React, { useState , useEffect } from 'react';
import { useForm } from 'react-hook-form'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import { ChevronLeft } from 'lucide-react';
import PriceChart from '../component/PriceChart.jsx';
import { Link } from 'react-router-dom';

const  Marketprice=()=>
{
    const { register, handleSubmit, formState: { errors } ,getValues } = useForm();
    const [nearbyMandis, setNearbyMandis] = useState([]);
    const [priceData, setPriceData] = useState(null);
    const [isSearching, setIsSearching] = useState(false);
    const [cropOptions, setCropOptions] = useState([]); 
    const [selectedMandi, setSelectedMandi] = useState(null); 
        



    const navigate = useNavigate();
    const fetchCrops = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return; 
                
            
                const response = await axios.get('http://localhost:3000/api/market/crops', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                console.log(response.data);
                setCropOptions(response.data); 
            } catch (error) {
                console.error("Failed to fetch crop list.", error);
            }
        };
        
    
    useEffect(() => {
        fetchCrops(); 
    }, []);

    const fetchPriceTrend = async (mandiName , cropName)=>{

        try{
            const token = localStorage.getItem('token')
            if(!token)return ;

            const response = await axios.post('http://localhost:3000/api/market/historical-prices',{
                mandiName: mandiName,
               cropName: cropName
            },{
            headers: { Authorization: `Bearer ${token}` }}

            
 )
        console.log("CHART DATA RECEIVED:", response.data.chartData); 

 setPriceData(response.data.chartData);
}
        catch(error)
        {
          if (error.response && error.response.status === 404) {
            console.warn("Historical data not found for this crop/mandi. Setting chart to empty.");
            setPriceData([]); // ✅ 404 पर खाली Array सेट करें
        } else {
            // 500 या अन्य गंभीर त्रुटियाँ
            console.error("Historical Price Fetch Error:", error.response?.data || error.message);
            alert('मूल्य रुझान प्राप्त करने में गंभीर त्रुटि हुई।');
        }
         }

    }

const handleMandiClick = (mandiName)=>{

    setSelectedMandi(mandiName);
   const currentCrop = getValues('cropName');    
 if (currentCrop && mandiName) {
       fetchPriceTrend(mandiName, currentCrop); 
    }
}
const onSubmit= async(data)=>{
           setIsSearching(true);
        try{
           const token = localStorage.getItem('token')
           if(!token)
           {
             return navigate('/login');
           }

           const response = await axios.post('http://localhost:3000/api/market/search-mandis',
            {
                pinCode: data.pinCode,
                cropName: data.cropName

            },
            {
                    headers: { Authorization: `Bearer ${token}` }
           }
            
           )
           setNearbyMandis(response.data.mandis);
           setPriceData(response.data.priceTrend);
         alert(`सफलतापूर्वक ${response.data.mandis.length} मंडियाँ मिलीं!`);


}catch(error)
        {
             console.error("Market search error:", error);
            alert('मंडी डेटा प्राप्त करने में विफल। कृपया पिन कोड जाँचें।');
        }
        setIsSearching(false);
    }
return(
        <>
         <div className="p-4 md:p-8 min-h-screen bg-gray-50">
            
          <Link 
    to="/dashboard" // ✅ सीधे /dashboard रूट पर नेविगेट करें
    className="mb-6 flex items-center space-x-2 text-lg font-medium text-green-700 cursor-pointer hover:text-green-800 transition"
>
    {/* Arrow Icon */}
    <ChevronLeft size={20} /> 
    
    {/* Text */}
    <span>बाजार मूल्य</span>
</Link>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-green-500">
                        <h2 className="text-xl font-semibold mb-4">अपनी फसल का भाव जानें</h2>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">फसल चुनें</label>
                              <select {...register("cropName", { required: true })} className="w-full border p-2 rounded-md mt-1">
            <option value="">फसल चुनें...</option>

            {cropOptions.map(crop => (
                <option key={crop.value} value={crop.value}>
                    {crop.label}
                </option>
            ))}
        </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">पिन कोड</label>
                                <input type="text" placeholder="जैसे: 452001" {...register("pinCode", { required: true })} className="w-full border p-2 rounded-md mt-1" />
                            </div>
                            <button type="submit" disabled={isSearching} className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400">
                                {isSearching ? 'खोज रहा है...' : 'मंडी खोजें'}
                            </button>
                        </form>
                        <p className="text-sm text-gray-500 mt-4 pt-4 border-t">मूल्य बढ़ाने के लिए सुझाव</p>
                    </div>
                </div>

            
                <div className="md:col-span-2 space-y-6">
                
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                        <h2 className="text-xl font-semibold mb-4">निकटतम मंडियाँ</h2>
                        {nearbyMandis.length === 0 && !isSearching ? (
                            <p className="text-gray-500">अपनी फसल और स्थान चुनकर मंडी खोजें।</p>
                        ) : (
                            <div className="space-y-3">
                                {nearbyMandis.map((mandi, index) => (
                                    
                                    <div key={index}   onClick={() => handleMandiClick(mandi.fullName || mandi.name)}  className="flex justify-between p-3 border rounded-md bg-gray-50 hover:bg-gray-100">
                                        <span className="font-medium text-gray-800">{mandi.name}</span>
                                        <span className="text-sm text-green-600">{mandi.distance} किमी</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                        <h2 className="text-xl font-semibold mb-4">मूल्य रुझान</h2>
                       <div className="bg-white p-6 rounded-xl shadow-lg">
    <h2 className="text-xl font-semibold mb-4">मूल्य रुझान</h2>
    <div className="h-64 flex items-center justify-center bg-gray-100 rounded-lg">
        
        {/* ✅ CRITICAL FIX: यहाँ PriceChart को रेंडर करें */}
        {priceData && priceData.length > 0 ? (
            <PriceChart 
                data={priceData} 
                // Note: currentPrice को array की आखिरी entry से लेना होगा
                currentPrice={priceData[priceData.length - 1]?.price} 
                mandiName={selectedMandi} // State से Mandi का नाम
                cropName={getValues('cropName')} // Form hook से Crop Name
            />
        ) : (
            // यदि डेटा खाली या null है
            <p className="text-gray-500">चार्ट यहाँ प्रदर्शित होगा</p>
        )}
    </div>
</div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}

export default Marketprice;