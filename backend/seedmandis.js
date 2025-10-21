import mongoose from 'mongoose'
import fs from 'fs/promises';
import path from 'path'
import dotenv from 'dotenv'


// import Mandi from './models/Mandi.js'

dotenv.config();
import MarketData from './models/Marketdata.js'; 
const MONGO_URL = process.env.MONGO_URL

const MANDI_JSON_PATH = path.resolve('./Data/Mandi_list.json');
const PRICE_DATA_PATH = path.resolve('./Data/market_prices_seed.json'); 


const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URL);
        console.log('✅ MongoDB connected for seeding.');
    } catch (err) {
        console.error('❌ MongoDB connection failed:', err);
        process.exit(1);
    }
};

const generatePriceData = (mandiName, commodity, basePrice) => {
    const data = [];
    const today = new Date();


    
    // पिछले 6 महीनों के लिए (26 सप्ताह)
    for (let i = 0; i < 26; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() - (i * 7));
        
        const randomChange = (Math.random() - 0.5) * 150; // मूल्य में छोटा बदलाव
        const price = Math.round(basePrice + randomChange);

        const mandiCode = mandiName.substring(0, 4).toUpperCase(); // जैसे 'INDO' या 'LUCK'

        
        data.push({
            mandiName: mandiName,
            commodity: commodity,
             mandiCode: mandiCode, 
            date: date,
            avgPrice: Math.max(1000, price)
        });
    }
    return data;
};


const importPriceData = async () => {
    try {
        await mongoose.connect(MONGO_URL);
        console.log('✅ MongoDB connected for price seeding.');

        // पुराने डेटा को साफ़ करें
        await MarketData.deleteMany({});
        console.log('👉 Existing MarketData cleared.');

        // 1. JSON फ़ाइल से डेटा पढ़ें
        const jsonString = await fs.readFile(PRICE_DATA_PATH, 'utf-8');
        const priceDataFromJson = JSON.parse(jsonString); // Original data from JSON

        // 2. Simuled Data जनरेट करें (जो Mandi Name, Code, Price सब सही से बनाता है)
        const samplePricesIndore = generatePriceData('Indore APMC Mandi', 'Wheat', 2400);
        const samplePricesLucknow = generatePriceData('Lucknow APMC', 'Sugarcane', 3000);
       
        const allPrices = [
            ...samplePricesIndore, 
            ...samplePricesLucknow, 
            ...priceDataFromJson // JSON data को भी जोड़ें
        ];

        // 4. डेटाबेस में डालें
          for (const price of allPrices) {
            await MarketData.updateOne(
                { 
                    mandiCode: price.mandiCode, 
                    commodity: price.commodity, 
                    date: price.date // Duplicates को मैच करने के लिए
                },
                { $set: price },
                { upsert: true, runValidators: true } // upsert: true ensure karta hai ki agar nahi mila to naya banaye
            );
        }
        
        console.log(`✅ ${allPrices.length} historical price records saved.`);
        
    } catch (error) {
        // Validation Error को स्पष्ट रूप से लॉग करें
        if (error.name === 'ValidationError' || error.code === 11000) {
             console.error('❌ CRITICAL: Validation/Duplicate Key Error. Check required fields or unique index.');
        } else {
             console.error('❌ CRITICAL: Price Data import failed:', error.message);
        }
    } finally {
        mongoose.connection.close();
    }
};

importPriceData();