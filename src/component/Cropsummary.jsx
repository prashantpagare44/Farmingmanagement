// src/components/CropSummary.jsx

import React from 'react';

const CropSummary = () => {
  // ✅ Placeholder data का उपयोग करें, जिसे हम बाद में API से बदल देंगे
  const crops = [
    { name: 'गेहूँ', status: 'अच्छी स्थिति में', need: 'सिंचाई की आवश्यकता' },
    { name: 'धान', status: 'उत्कृष्ट', need: 'कोई आवश्यकता नहीं' }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-semibold mb-4">आपकी फसलों का सारांश</h2>
      
      <div className="space-y-4">
        {crops.map((crop, index) => (
          <div key={index} className="flex justify-between items-center border-b pb-2 last:border-b-0">
            {/* फसल का नाम */}
            <span className="text-gray-800 font-medium">{crop.name}</span>
            
            {/* स्थिति और आवश्यकता */}
            <div className="text-sm text-right">
              <p className={`font-semibold ${crop.status === 'उत्कृष्ट' ? 'text-green-600' : 'text-orange-500'}`}>
                {crop.status}
              </p>
              <p className="text-xs text-gray-500">
                {crop.need}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* कॉल-टू-एक्शन बटन */}
      <div className="mt-6 text-center">
        <button className="bg-green-600 text-white py-2 px-6 rounded-lg font-medium hover:bg-green-700 transition">
          फसल मार्गदर्शन देखें
        </button>
      </div>
    </div>
  );
};

export default CropSummary;