// models/User.js

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    email: { type: String, trim: true, required: true, unique: true },
    password: { type: String, trim: true, required: false }, // ✅ अब password यहीं होगा
    fullName: { type: String, trim: true },
    mobileNumber: { type: String, trim: true },
    dateOfBirth: { type: Date },
    village: { type: String, trim: true },
    state: { type: String, trim: true },
    pinCode: { type: String, trim: true },
    country: { type: String, trim: true },
    countryCode: { type: String, trim: true }, 
    profilePicture: { type: String, default: '' },
    farmName: { type: String, trim: true },
    soilType: { type: String, enum: ['Clay', 'Sandy', 'Loamy', 'Silty', 'Peaty', 'Chalky', 'Other'] },
    irrigationMethod: { type: String, enum: ['Flood', 'Ditch', 'Basin', 'Border', 'Drip', 'Sprinkler', 'Lift', 'Other'] },
    isProfileComplete: { type: Boolean, default: false },
    resetPasswordToken: { type: String },
    resetPasswordExpire: Date,
    googleId: { // ✅ Google ID भी यहीं होगा
        type: String,
        unique: true,
        sparse: true,
    },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

userSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('User', userSchema);