// backend/models/Crop.js

import mongoose from 'mongoose';

const CropSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    plantingDate: {
        type: Date,
        required: true,
    },
    stage: {
        type: String,
        enum: ['Sowing', 'Vegetative', 'Flowering', 'Harvesting'],
        default: 'Sowing'
    },
    acreage: {
        type: Number,
        required: true,
    },
    expectedHarvestDate: {
        type: Date,
    },
    seedVariety: {
        type: String,
        trim: true,
    },
}, {
    timestamps: true 
});

const Crop = mongoose.models.Crop || mongoose.model('Crop', CropSchema);

export default Crop;