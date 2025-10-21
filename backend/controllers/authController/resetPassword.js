import jwt from 'jsonwebtoken';
import User from '../../models/User.js';
import Auth from '../../models/Auth.js'
import bcrypt from 'bcrypt'

export const resetPassword = async (req, res) => {
    const { token } = req.params;
    const { password } = req.body;
    try {
        const user = await User.findOne({
            resetPasswordToken: token,
            resetPasswordExpire: { $gt: Date.now() }
        });
        if (!user) { return res.status(400).json({ message: 'Invalid or expired token' }); }
        user.password = await bcrypt.hash(password, 10); // ✅ password को User स्कीमा में अपडेट करें
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save();
        res.status(200).json({ message: 'Password reset successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
