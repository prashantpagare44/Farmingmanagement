
import React, { useState } from 'react';
import axios from 'axios';
import { Camera, Upload, X } from 'lucide-react'; 
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';



export default function Aisolution() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState('');
    const [cropName, setCropName] = useState('गेहूं'); 
    const [diagnosis, setDiagnosis] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const CROP_OPTIONS = ['गेहूं', 'धान', 'मक्का', 'आलू', 'सरसों', 'गन्ना', 'टमाटर', 'अन्य'];

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
            setDiagnosis(null);
            setError('');
        }
    };

    const fileToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                const base64String = reader.result.split(',')[1];
                resolve(base64String);
            };
            reader.onerror = error => reject(error);
        });
    };

    const handleDiagnose = async () => {
        if (!selectedFile || loading) return;

        setLoading(true);
        setError('');
        setDiagnosis(null);

        try {
            const base64Image = await fileToBase64(selectedFile);
            const token = localStorage.getItem('token');
            const mimeType = selectedFile.type;

            const response = await axios.post(
                'http://localhost:3000/api/market/diagnose', 
                { 
                    base64Image, 
                    mimeType, 
                    cropName 
                },
                { 
                    headers: { Authorization: `Bearer ${token}` } 
                }
            );

            setDiagnosis(response.data.diagnosis);

        } catch (err) {
            console.error("Diagnosis Error:", err);
            setError('निदान करने में कोई त्रुटि हुई। कृपया सुनिश्चित करें कि आपकी API Key सही है और सर्वर चल रहा है।');
        } finally {
            setLoading(false);
        }
    };
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">
             <div className="max-w-5xl  space-y-8  p-5">
                <button 
                    onClick={() => navigate('/dashboard')} 
                    className="flex items-center space-x-2 text-green-700 font-medium hover:text-green-900 transition"
                >
                    <ChevronLeft size={20} />
                    <span>डैशबोर्ड पर वापस जाएँ</span>
                </button>
             </div>
            

            <h1 className="text-3xl font-bold text-green-700 mb-6 border-b pb-2">कृषि रोग निदान (AI Samadhan)</h1>
            <p className="mb-6 text-gray-600">अपनी फसल की प्रभावित पत्ती या तने की तस्वीर अपलोड करें। AI तुरंत बीमारी की पहचान करेगा और उपचार बताएगा।</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg h-fit">
                    <h2 className="text-xl font-semibold mb-4 text-gray-800">1. तस्वीर अपलोड करें</h2>
                    
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">फसल का नाम:</label>
                        <select 
                            value={cropName} 
                            onChange={(e) => setCropName(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
                        >
                            {CROP_OPTIONS.map(crop => (
                                <option key={crop} value={crop}>{crop}</option>
                            ))}
                        </select>
                    </div>

                    <input
                        type="file"
                        id="image-upload"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                    />
                    
                    <label 
                        htmlFor="image-upload" 
                        className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition"
                    >
                        <Upload className="w-10 h-10 text-green-500 mb-2" />
                        <p className="text-sm text-gray-600">तस्वीर खींचें या अपलोड करें</p>
                        <p className="text-xs text-gray-500 mt-1">JPEG या PNG फॉर्मेट</p>
                    </label>

                    {previewUrl && (
                        <div className="mt-4 relative">
                            <img src={previewUrl} alt="Preview" className="w-full h-auto rounded-lg shadow-md max-h-64 object-contain" />
                            <button 
                                onClick={() => { setSelectedFile(null); setPreviewUrl(''); setDiagnosis(null); }}
                                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    )}
                    
                    <button
                        onClick={handleDiagnose}
                        disabled={!selectedFile || loading}
                        className={`w-full mt-6 py-3 px-4 rounded-lg text-white font-semibold transition ${
                            selectedFile && !loading
                                ? 'bg-green-600 hover:bg-green-700'
                                : 'bg-gray-400 cursor-not-allowed'
                        }`}
                    >
                        {loading ? 'निदान हो रहा है...' : 'AI से निदान प्राप्त करें'}
                    </button>
                </div>

                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-semibold mb-4 text-gray-800">2. निदान और उपचार</h2>
                    
                    {error && (
                        <div className="p-4 bg-red-100 text-red-700 rounded-lg mb-4">
                            {error}
                        </div>
                    )}

                    {loading && (
                        <div className="flex items-center justify-center h-48">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
                            <p className="ml-3 text-green-600">AI आपकी फसल का विश्लेषण कर रहा है...</p>
                        </div>
                    )}

                    {diagnosis && (
                        <div className="prose max-w-none">
                            <p className="whitespace-pre-wrap">{diagnosis}</p>
                        </div>
                    )}

                    {!selectedFile && !loading && !diagnosis && (
                        <div className="text-center p-10 border-2 border-dashed border-gray-200 rounded-lg text-gray-500">
                            कृपया निदान शुरू करने के लिए फसल की तस्वीर अपलोड करें।
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}