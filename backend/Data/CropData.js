export const CROP_LIST=[
    { value: 'Wheat', label: 'गेहूँ (Wheat)', category: 'Cereals' },
    { value: 'Rice', label: 'धान/चावल (Rice)', category: 'Cereals' },
    { value: 'Maize', label: 'मक्का (Maize/Corn)', category: 'Cereals' },
    { value: 'Soybean', label: 'सोयाबीन', category: 'Oilseeds' },
    { value: 'Mustard', label: 'सरसों', category: 'Oilseeds' },
    { value: 'Potato', label: 'आलू (Potato)', category: 'Vegetables' },
    { value: 'Sugarcane', label: 'गन्ना (Sugarcane)', category: 'Cash Crop' },
    { value: 'Cotton', label: 'कपास (Cotton)', category: 'Cash Crop' },
    { value: 'Gram', label: 'चना', category: 'Pulses' },
    { value: 'Arhar', label: 'अरहर/तूर', category: 'Pulses' },
    { value: 'Bajra', label: 'बाजरा', category: 'Millets' },
    { value: 'Jowar', label: 'ज्वार', category: 'Millets' },
]

export const getCropCategories = () => {
    return Array.from(new Set(CROP_LIST.map(crop => crop.category)));
};
