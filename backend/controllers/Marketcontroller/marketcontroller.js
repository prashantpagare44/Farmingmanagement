import axios from 'axios';
import MarketData from '../../models/Marketdata.js';
import { CROP_LIST } from '../../Data/CropData.js';
import { MANDI_LOCATIONS, calculateDistance } from '../../utils/mandiData.js';
import Mandi from '../../models/Mandi.js'



const MAX_DISTANCE_KM = 50000; 

async function getCoordsFromPinCode( pinCode , countryCode)
{
    const apikey = process.env.OPENCAGE_API_KEY
    if(!apikey)
    {
         console.error("OPENCAGE_API_KEY is missing in .env file.");
      return res.status(503).json({ message: 'Server is missing location configuration (API Key).' }); 

    }
    
   const url = `https://api.opencagedata.com/geocode/v1/json?q=${pinCode}&countrycode=${countryCode}&key=${apikey}`;
   
   const response = await axios.get(url);
    const result = response.data.results[0];

     if (!result) {
        throw new Error("Could not find coordinates for the given PIN code.");
    }
    return result.geometry;
   
}
// Mandi.createIndexes().then(() => console.log("Mandi Geo-Index created.")); 

export const searchMandis = async(req,res)=>{
     const { pinCode, cropName } = req.body; 

    try{
           const apiKey = process.env.OPENCAGE_API_KEY;
              
        if (!apiKey) {
            return res.status(503).json({ message: 'Geo-location service is down. Please check API Key.' }); 
        }  

        const coords = await getCoordsFromPinCode(pinCode, 'in');
        const USER_LAT = coords.lat;
        const USER_LON = coords.lng;

        console.log(`Searching for PIN code ${pinCode}. Coords: [Lon: ${USER_LON}, Lat: ${USER_LAT}]`);

        const nearbyMandis = await Mandi.aggregate([
            {
                $geoNear: {
                    near: { type: "Point", coordinates: [USER_LON, USER_LAT] },
                    distanceField: "distance", 
                    maxDistance: MAX_DISTANCE_KM, 
                    spherical: true
                }
            },
            { $limit: 20 } 
        ]);

      res.status(200).json({
            message: "Nearby mandis found successfully.",
            mandis: nearbyMandis.map(mandi => ({
                name: mandi.name,
                distance: (mandi.distance / 1000).toFixed(1) // दूरी को मीटर से KM में बदलें
            })),
            priceTrend: { data: [] } // अभी Price Trend डेटा खाली रखें
        });

    }
    
    catch(error)
    {
       console.error("Market search error:", error);
       console.error("CRITICAL ERROR: Geo-coding API or Calculation failed.");
        console.error("Axios Error Details:", error.response?.data || error.message); 
        res.status(500).json({ message: 'Error searching markets or invalid PIN code.' });
    }

}

const simulateHistoricalData = (cropName)=>{
     const BASE_PRICE = cropName === 'Wheat' ? 2000 : 3500;
    const chartData = [];
    const today = new Date();

    for (let i = 0; i < 26; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() - (i * 7));
        const randomChange = (Math.random() - 0.5) * 200;
        const price = Math.round(BASE_PRICE + randomChange);
        chartData.push({
            date: date.toISOString().split('T')[0],
            price: Math.max(1500, price)
        });
    }
    return chartData.reverse();
}
export const getHistoricalPrices = async ( req , res )=>{

    const { mandiName , cropName } = req.body;
    //   const searchMandiName = mandiName.toUpperCase();
    // const searchCropName = cropName.toUpperCase(); 
    
    try{
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth()-6);

        const mandiNameRegex = new RegExp(mandiName, 'i'); 
         const cropNameRegex = new RegExp(cropName, 'i'); 
          const SEARCH_CROP = cropName.toUpperCase()
        
       let historicalData = await MarketData.find({
            // Fix: MandiName को बिना UpperCase के भेजें (जैसा कि Seed Script में है)
             mandiName: mandiNameRegex, 
            commodity: cropNameRegex,
            date: { $gte: sixMonthsAgo } 
        }).sort({ date: 1 });

        if ( historicalData.length === 0) {
            console.log("Database is empty. Using simulated data for chart.");
            // ⚠️ WARNING: यहां आप simulateHistoricalData को call कर रहे हैं
            historicalData = simulateHistoricalData(cropName);
             return res.status(200).json({ 
            chartData: [], 
            currentPrice: 0,
            message: "कोई डेटा नहीं, कृपया बाद में देखें।" 
        }); 
        }

        // ✅ CRITICAL FIX: map function में return statement को ठीक किया गया
        const chartData = historicalData.map(item => {
            const dateObject = new Date(item.date);
            // item.avgPrice or item.price (for simulated data)
            const priceValue = item.avgPrice || item.price || 0; 
            
            return { // <-- CRITICAL: यह return missing था
                date: dateObject.toISOString().split('T')[0], 
                price: priceValue
            };
        });

        const currentPrice = chartData[chartData.length - 1]?.price; // ✅ Optional chaining for safety

        return res.status(200).json({ // Fix: function के अंत में return
            chartData: chartData,
            currentPrice: currentPrice,
            message: "मूल्य रुझान सफलतापूर्वक लोड हुआ।"
        });
    } catch(error) {
        console.error('CRITICAL SERVER CRASH in getHistoricalPrices:', error); 
        return res.status(500).json({ message: 'Error fetching historical prices', error: error.message });
    }
};

export const getCropList = async (req, res) => {
    try {
        res.status(200).json(CROP_LIST);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching crop list' });
    }
};

