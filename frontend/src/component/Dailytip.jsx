// src/components/DailyTip.jsx

import React from 'react';

const DailyTip = ({ tip }) => {
    
    const getTipColor = (text) => {
        if (text && text.includes('सिंचाई')) return 'text-orange-600 bg-orange-50';
        if (text && text.includes('बारिश')) return 'text-blue-600 bg-blue-50';
        return 'text-green-700 bg-green-50';
    };

    const defaultTip = 'आज दोपहर में बारिश होने की संभावना है, इसलिए सिंचाई बंद रखें और जल निकासी की व्यवस्था सुनिश्चित करें ताकि फसल को नुकसान न हो।';
    const finalTip = tip || defaultTip;
    const colorClass = getTipColor(finalTip);

    return (
       <div className={`p-5 rounded-xl shadow-lg border-l-8 ${colorClass}`}>
            <h2 className="text-2xl font-bold text-gray-800 flex items-center space-x-3">
                <span className="text-3xl">💡</span>
                <span>मुख्य सलाहकार सूचना</span>
            </h2>
            <p className="mt-3 text-lg font-medium text-gray-700">
                {finalTip}
            </p>
        </div>
    );
};

export default DailyTip;