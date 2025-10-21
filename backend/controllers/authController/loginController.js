import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../../models/User.js';
import Auth from '../../models/Auth.js'; // Agar Auth ka upyog ho raha hai

export const login = async (req, res) => {
    const { email , password } = req.body;

    try {
        console.log("Login attempt with:", req.body);
    // console.log("Searching for user with identifier:", identifier); // ✅ Debugging ke liye


        const user = await User.findOne({ 
            $or: [{ email: email }]
        });

        if (!user) {
        
            return res.status(404).json({ message: 'User not found' });
        }
        console.log("User found during login:", user.email);
        // console.log("User found during login:", user);
        
        if (!user.password) {
            console.log("User has no password. (Likely a Google user)");
            return res.status(400).json({ message: 'Please log in with Google.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            console.log("Invalid credentials for user:", user.email);
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.status(200).json({ 
            token, 
            message: 'Login successful', 
            user: user
        });

    } catch (error) {
        console.error("Login Server Error:", error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};