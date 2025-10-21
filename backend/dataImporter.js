import cron from 'node-cron';
import axios from 'axios';
import mongoose from 'mongoose';
import MarketData from '../models/MarketData.js';

const AGMARKET_API_URL =  process.env.AGMARKET_API_URL; 

const MONGO_URI = process.env.MONGO_URL; 

async function fetchAndSaveDailyPrice(){
        
    const date = new Date().toISOString().split('T')[0];

    try{
          const response = await axios.get(AGMARKET_API_URL, {
            params: { date: date } 
        });
         const dailyPrices = response.data.map(item => ({
            mandiCode: item.mandi_code, 
            commodity: item.commodity_name, 
            date: new Date(item.arrival_date), 
            avgPrice: parseFloat(item.average_price), 
            
        }));

        for (const price of dailyPrices) {
            await MarketData.updateOne(
                { mandiCode: price.mandiCode, commodity: price.commodity, date: price.date },
                { $set: price },
                { upsert: true } 
            );
        }
  console.log(`✅ ${dailyPrices.length} daily price records saved/updated successfully.`);


    }
    catch(error)
    {
     console.error('❌ Error in daily price import:', error.message);

    }
    const job = cron.schedule('0 30 0 * * *', () => {
    mongoose.connect(MONGO_URI)
        .then(() => fetchAndSaveDailyPrice())
        .catch(err => console.error('MongoDB connection failed for cron:', err));
}, {
    scheduled: false, // इसे अभी न चलाएँ
    timezone: "Asia/Kolkata" // भारत का समय क्षेत्र
});


    
}
export default job;


