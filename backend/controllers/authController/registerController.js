import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../../models/User.js';
import Auth from '../../models/Auth.js';

export const register = async (req, res) => {
    const { email, password } = req.body;
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) { return res.status(400).json({ message: "user already exists" }); }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ email, password: hashedPassword }); // ✅ password को newUser ऑब्जेक्ट में शामिल करें
     console.log("New user to be saved:", newUser);
        const savedUser = await newUser.save();

        // const newAuth = new Auth({
        //     userId: savedUser._id,
        //     authProvider: 'manual',
        // });
        // await newAuth.save();
        
        const token = jwt.sign({ id: savedUser._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.status(201).json({ token, message: 'Registration successful' });

    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
