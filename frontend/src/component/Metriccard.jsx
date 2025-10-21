import React from 'react';

const MetricCard = ({ name, value, icon }) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-center justify-center text-center">
            <div className="text-4xl mb-2">{icon}</div>
            <p className="text-sm font-medium text-gray-500">{name}</p>
            <p className="text-xl font-bold text-gray-800">{value}</p>
        </div>
    );
};

export default MetricCard;