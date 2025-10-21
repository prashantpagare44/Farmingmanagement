

const mongoose = require("mongoose");
const authSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    authProvider: { type: String, enum: ['manual', 'google', 'faceLock'], required: true },
  
    googleId: { type: String, unique: true, sparse: true },
    webauthnCredentials: [{ /* ... */ }],
});
module.exports = mongoose.model('Auth', authSchema);