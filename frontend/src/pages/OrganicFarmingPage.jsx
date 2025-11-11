// src/pages/OrganicFarmingPage.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Leaf, Search, Layers } from 'lucide-react'; // Icons

// --- Reusable Remedy Card Component ---
// यह कार्ड लिस्ट में हर उपाय को दिखाता है
const RemedyCard = ({ remedy }) => (
    <div className="p-4 border rounded-xl bg-green-50 hover:shadow-md transition cursor-pointer">
        <h3 className="font-semibold text-lg text-green-800">{remedy.name}</h3>
        <p className="text-sm text-gray-600 mt-1">
            लक्ष्य: <span className="font-medium text-orange-600">{remedy.targets ? remedy.targets.join(', ') : 'N/A'}</span>
        </p>
        <p className="text-xs text-blue-500 mt-2">अधिक जानें </p>
    </div>
);


const OrganicFarmingPage = () => {
    const navigate = useNavigate();
    
    // ✅ CRITICAL FIX 1: सभी आवश्यक states यहाँ परिभाषित करें
    const [remedies, setRemedies] = useState([]); 
    const [filteredRemedies, setFilteredRemedies] = useState([]);
    const [rotationAdvice, setRotationAdvice] = useState('सलाह लोड हो रही है...');
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [customRemedyResult, setCustomRemedyResult] = useState(null); // AI Search Result

    // --- Data Fetching Logic (All Data) ---
    const fetchData = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            
            const [remedyRes, rotationRes] = await Promise.all([
                // Route to get list of remedies (from static JSON/DB)
                axios.get('http://localhost:3000/api/organic/remedies', { headers: { Authorization: `Bearer ${token}` } }),
                // Route to get user-specific rotation advice
                axios.get('http://localhost:3000/api/organic/rotation', { headers: { Authorization: `Bearer ${token}` } })
            ]);

            setRemedies(remedyRes.data);
            setFilteredRemedies(remedyRes.data); // Initially show all
            setRotationAdvice(rotationRes.data.advice);

        } catch (error) {
            console.error("Organic Data Error:", error);
            setRotationAdvice("डेटा लोड करने में विफल। API Key/Network जाँचें।");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);
    
    // --- Live Search Filter Logic ---
    useEffect(() => {
        if (!remedies || !searchTerm) {
            setFilteredRemedies(remedies);
            return;
        }
        const lowerCaseSearch = searchTerm.toLowerCase();
        const filtered = remedies.filter(remedy => 
            remedy.name.toLowerCase().includes(lowerCaseSearch) ||
            remedy.targets.some(target => target.toLowerCase().includes(lowerCaseSearch))
        );
        setFilteredRemedies(filtered);
    }, [searchTerm, remedies]);

    // --- AI Diagnosis Search Logic ---
    const handleSearchDiagnosis = async (e) => {
        e.preventDefault();
        const query = searchTerm.trim();
        if (!query) return;
        
        // Note: For simplicity, we assume a fixed crop name (Wheat)
        const cropName = "Wheat";

        try {
            const token = localStorage.getItem('token');
            const response = await axios.post('http://localhost:3000/api/organic/diagnosis', {
                problemName: query,
                cropName: cropName
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            
            // ✅ AI Response ko set karein
            setCustomRemedyResult(response.data.remedy);
            setSearchTerm(''); // Clear search box
        } catch (error) {
            alert(error.response?.data?.message || "AI निदान में त्रुटि हुई।");
        }
    };


    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-5xl mx-auto space-y-8">
                
                {/* Back Button */}
                <div onClick={() => navigate('/dashboard')} className="mb-6 flex items-center space-x-2 text-lg font-medium text-green-700 cursor-pointer hover:text-green-900">
                    <ChevronLeft size={20} />
                    <span>डैशबोर्ड पर वापस जाएँ</span>
                </div>

                <h1 className="text-3xl font-bold text-gray-800 flex items-center space-x-3">
                    <Leaf size={30} className="text-green-600" />
                    <span>जैविक खेती मार्गदर्शन</span>
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    
                    {/* 1. CROP ROTATION ADVISOR (Left Column) */}
                    <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-lg border-t-4 border-yellow-600 h-max">
                        <h2 className="text-xl font-bold mb-3 flex items-center space-x-2">
                            <Layers size={20} className="text-yellow-600"/>
                            <span>फसल चक्रण सलाहकार</span>
                        </h2>
                        <p className="text-sm text-gray-600 mb-4">पिछली फसल के अनुसार सुझाव:</p>
                        
                        <div className="p-3 bg-yellow-50 rounded-lg">
                            {loading ? (
                                <p className="text-yellow-800">सलाह लोड हो रही है...</p>
                            ) : (
                                <p className="font-semibold text-yellow-800 text-sm whitespace-pre-wrap">
                                    👉 {rotationAdvice}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* 2. ORGANIC REMEDIES LIST (Right/Main Column) */}
                    <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-lg border-t-4 border-green-600">
                        <h2 className="text-xl font-bold mb-4">प्राकृतिक कीट नियंत्रण उपचार</h2>
                        
                        {/* ✅ SEARCH BAR FOR AI & FILTER */}
                        <form onSubmit={handleSearchDiagnosis} className="relative mb-4">
                            <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
                            <input 
                                type="text" 
                                placeholder="उपचार या कीट का नाम खोजें (जैसे: माहू या रस्ट रोग)..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full border p-2 pl-10 rounded-lg focus:ring-green-500 focus:border-green-500" 
                            />
                            <button type="submit" className="absolute right-0 top-0 h-full px-4 bg-green-600 text-white rounded-r-lg hover:bg-green-700">
                                खोजें
                            </button>
                        </form>

                        {/* ✅ AI Result Display (Priority to custom search) */}
                        {customRemedyResult ? (
                            <div className="p-4 bg-green-100 rounded-lg whitespace-pre-wrap mb-4">
                                <h3 className="font-bold text-green-800">AI द्वारा सुझाया गया उपचार:</h3>
                                <p className="mt-2 text-gray-700">{customRemedyResult}</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {loading ? (
                                    <p className="col-span-2 text-gray-500">जैविक उपचार सूची लोड हो रही है...</p>
                                ) : filteredRemedies.length === 0 ? (
                                    <p className="col-span-2 text-red-500">कोई उपचार नहीं मिला।</p>
                                ) : (
                                    filteredRemedies.map((remedy, index) => (
                                        <RemedyCard key={index} remedy={remedy} />
                                    ))
                                )}
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

// Reusable Remedy Card Component (Ensure this is defined outside the main component function)
//  RemedyCard = ({ remedy }) => (
//     <div className="p-4 border rounded-xl bg-green-50 hover:shadow-md transition cursor-pointer">
//         <h3 className="font-semibold text-lg text-green-800">{remedy.name}</h3>
//         <p className="text-sm text-gray-600 mt-1">
//             लक्ष्य: <span className="font-medium text-orange-600">{remedy.targets ? remedy.targets.join(', ') : 'N/A'}</span>
//         </p>
//         <p className="text-xs text-blue-500 mt-2">अधिक जानें </p>
//     </div>
// );

export default OrganicFarmingPage;