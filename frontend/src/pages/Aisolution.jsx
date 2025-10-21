import React , { useState } from 'react'

import { useNavigate } from 'react-router-dom'

import { useForm } from 'react-hook-form'
import axios from 'axios'

import { ChevronLeft , Brain , Camera , Search , Leaf , TrendingUp } from 'lucide-react'

const AISolutions = ()=>{
    const navigate = useNavigate();

    const { register , handleSubmit }= useForm();

    const [recommendation , setRecommendation ] = useState(null);
    const [diagonosisResult , setDiagnosisResult ] = useState(null);

    const [isLoading , setIsLoading ]= useState(false);

    const fetchRecommendation = async () => {
        setIsLoading(true);
        try {
            const token = localStorage.getItem('token');
            // Assuming your controller is accessible at /api/ai/recommendation
            const response = await axios.get('http://localhost:3000/api/market/ai/recommendation', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setRecommendation(response.data);
        } catch (error) {
            alert('सुझाव प्राप्त करने में विफल। प्रोफ़ाइल जानकारी जाँचें।');
        }
        setIsLoading(false);
    };
     const onDiagnoseImage = async (data) => {
        setIsLoading(true);
        const file = data.cropImage[0];
        if (!file) return alert('कृपया तस्वीर चुनें।');

        try {
            const token = localStorage.getItem('token');
            const formData = new FormData();
            formData.append('cropImage', file);

            // Assuming your controller is accessible at /api/ai/diagnose
            const response = await axios.post('http://localhost:3000/api/market/ai/diagnose', formData, {
                headers: { 
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            setDiagnosisResult(response.data);
        } catch (error) {
            alert('निदान विफल। कृपया तस्वीर का फॉर्मेट (JPG/PNG) जाँचें।');
        }
        setIsLoading(false);
    };
  return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                
                {/* Back Button */}
                <div onClick={() => navigate('/dashboard')} className="mb-6 flex items-center space-x-2 text-lg font-medium text-green-700 cursor-pointer">
                    <ChevronLeft size={20} />
                    <span>AI समाधान</span>
                </div>

                <h1 className="text-3xl font-bold text-gray-800 flex items-center space-x-3">
                    <Brain size={30} />
                    <span>बुद्धिमान कृषि निदान</span>
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-yellow-500 space-y-4">
                        <h2 className="text-xl font-semibold flex items-center space-x-2 text-gray-700">
                            <TrendingUp size={20} />
                            <span>इष्टतम फसल सुझाव</span>
                        </h2>
                        <p className="text-sm text-gray-600">अपनी मिट्टी और स्थान के अनुसार सर्वश्रेष्ठ फ़सलें जानें।</p>
                        
                        <div className="mt-4">
                            <button
                                onClick={fetchRecommendation}
                                disabled={isLoading}
                                className="w-full py-2 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 disabled:bg-gray-400 transition"
                            >
                                {isLoading ? 'विश्लेषण हो रहा है...' : 'फसलें सुझाएँ'}
                            </button>
                        </div>
                        
                        {recommendation && (
                            <div className="p-3 bg-yellow-50 rounded-md">
                                <p className="font-semibold text-yellow-800">{recommendation.message}</p>
                            </div>
                        )}
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-red-500 space-y-4">
                        <h2 className="text-xl font-semibold flex items-center space-x-2 text-gray-700">
                            <Camera size={20} />
                            <span>फसल रोग पहचान</span>
                        </h2>
                        <p className="text-sm text-gray-600">तस्वीर अपलोड करें और तुरंत रोग का निदान प्राप्त करें।</p>
                        
                        <form onSubmit={handleSubmit(onDiagnoseImage)} className="space-y-4">
                            <input
                                type="file"
                                accept="image/jpeg, image/png"
                                {...register("cropImage", { required: true })}
                                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                            />
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 disabled:bg-gray-400 transition"
                            >
                                {isLoading ? 'निदान हो रहा है...' : 'तस्वीर का निदान करें'}
                            </button>
                        </form>
                        
                       { diagonosisResult && (
    <div className="p-3 bg-red-50 rounded-md">
        <p className="font-semibold text-red-800">✅ निदान सफल:</p>
        {/* ✅ Final Display Fix: fullDiagnosis दिखाएँ */}
        <p className="whitespace-pre-wrap text-sm text-gray-800 mt-2">{diagnosisResult.fullDiagnosis}</p>
        
        {/* आप यहाँ बटन भी जोड़ सकते हैं: */}
        <button className="text-xs text-blue-600 mt-2">उपचार की विस्तृत जानकारी</button>
    </div>
)}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AISolutions;
