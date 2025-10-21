export const MANDI_LOCATIONS = [
    { name: "इंदौर मंडी", code: "IND01", lat: 22.7196, lon: 75.8577 }, 
    { name: "देवास मंडी", code: "DEW02", lat: 22.9554, lon: 76.0526 },
    { name: "पीथमपुर मंडी", code: "PMP03", lat: 22.6133, lon: 75.6989 },
    { name: "उज्जैन मंडी", code: "UJN04", lat: 23.1798, lon: 75.7885 } 
];

export function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; 
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        0.5 - Math.cos(dLat)/2 + 
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * (0.5 - Math.cos(dLon)/2);

    return R * 2 * Math.asin(Math.sqrt(a)); 
}
