
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, BookOpen, Link, Zap,Leaf } from 'lucide-react';

const GyanBhandar = () => {
    const navigate = useNavigate();

    const farmingTips = [
        { title: 'मृदा स्वास्थ्य प्रबंधन', desc: 'मिट्टी के पोषक तत्वों को प्राकृतिक रूप से कैसे बनाए रखें और रासायनिक खादों से बचें।', icon: <Leaf size={24} /> },
        { title: 'बीज का चुनाव', desc: 'अपने क्षेत्र और मौसम के लिए सबसे अच्छी बीजों की किस्मों का चुनाव कैसे करें।', icon: <BookOpen size={24} /> },
        { title: 'जैविक नियंत्रण तकनीक', desc: 'कीटों को नियंत्रित करने के लिए नीम तेल और लहसुन-मिर्च के घोल का उपयोग।' },
        { title: 'फसल चक्रण के लाभ', desc: 'जानें कि सही फसल चक्रण से आपकी उपज कैसे बढ़ सकती है और मिट्टी का स्वास्थ्य कैसे सुधर सकता है।' },
    ];

    const resources = [
        { name: 'AGMARKNET', url: 'https://agmarknet.gov.in', desc: 'दैनिक मंडी भाव और बाजार की जानकारी।' },
        { name: 'Data.gov.in', url: 'https://data.gov.in', desc: 'सरकारी कृषि डेटासेट प्राप्त करें।' },
        { name: 'किसान पोर्टल (PM Kisan)', url: 'https://pmkisan.gov.in/', desc: 'सरकारी योजनाओं की जानकारी।' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-6xl mx-auto space-y-8">
                
                <div onClick={() => navigate('/dashboard')} className="mb-6 flex items-center space-x-2 text-lg font-medium text-green-700 cursor-pointer hover:text-green-900">
                    <ChevronLeft size={20} />
                    <span>डैशबोर्ड पर वापस जाएँ</span>
                </div>

                <h1 className="text-3xl font-bold text-gray-800 flex items-center space-x-3 border-b pb-3">
                    <BookOpen size={30} className="text-green-600" />
                    <span>ज्ञान भंडार: खेती की जानकारी</span>
                </h1>

                <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-green-600">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">स्मार्ट खेती के सिद्धांत</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {farmingTips.map((tip, index) => (
                            <TipCard key={index} title={tip.title} desc={tip.desc} icon={tip.icon} />
                        ))}
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-blue-600">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">उपयोगी सरकारी पोर्टल्स</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {resources.map((res, index) => (
                            <ResourceCard key={index} name={res.name} url={res.url} desc={res.desc} />
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

const TipCard = ({ title, desc, icon }) => (
    <div className="p-4 border rounded-lg bg-gray-50 hover:bg-gray-100 transition duration-200 flex items-start space-x-3">
        <Zap size={24} className="text-yellow-600 flex-shrink-0 mt-1" />
        <div>
            <h3 className="font-semibold text-lg text-gray-800">{title}</h3>
            <p className="text-sm text-gray-600 mt-1">{desc}</p>
        </div>
    </div>
);

const ResourceCard = ({ name, url, desc }) => (
    <a href={url} target="_blank" rel="noopener noreferrer" className="block p-4 border rounded-lg shadow-sm bg-white hover:shadow-md transition duration-200">
        <Link size={20} className="text-blue-600 mb-2" />
        <h3 className="font-bold text-xl text-blue-700">{name}</h3>
        <p className="text-xs text-gray-600 mt-1">{desc}</p>
    </a>
);


export default GyanBhandar;