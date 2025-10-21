import mongoose from 'mongoose'

const marketSchema = new mongoose.Schema(
    {
    mandiName: { type: String, required: true },
    mandiCode: { type: String, required: true },
    commodity: { type: String, required: true },
    date: { type: Date, required: true },
    minPrice: { type: Number },
    maxPrice: { type: Number },
    avgPrice: { type: Number },
},{ timestamps: true })

marketSchema.index({ mandiCode: 1, commodity: 1, date: -1 }, { unique: true });

export default mongoose.model('MarketData', marketSchema); 
