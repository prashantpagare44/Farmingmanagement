import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../../models/User.js';
import Auth from '../../models/Auth.js';
import nodemailer from 'nodemailer';
import crypto from 'crypto';
import twilio from 'twilio';

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);


export const forgotPassword = async (req, res) => {
    const { identifier } = req.body
    let user; 
    try {
        user = await User.findOne({ email: identifier });
        if (!user) {
            user = await User.findOne({ mobileNumber: identifier });
        }
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        console.log('Nodemailer User:', process.env.EMAIL_USER); 
        console.log('Nodemailer Pass:', process.env.EMAIL_PASS); 
        const resetToken = crypto.randomBytes(20).toString('hex');
        user.resetPasswordToken = resetToken;
        user.resetPasswordExpire = Date.now() + 3600000;
        await user.save();

        const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;

        if (user.email) {
            const transporter = nodemailer.createTransport({
                service: "gmail",
                auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
            });
            const mailOptions = {
                from: process.env.EMAIL_USER, 
                to: user.email,
                subject: "Password Reset Request",
                html: `<h1>Password Reset Link</h1> <p> Click on this link to reset your password:</p> <a href="${resetUrl}">Reset Password</a>`
            };
            const info = await transporter.sendMail(mailOptions);
            console.log(info);
            return res.status(200).json({ message: 'Password reset email sent' });
        }
         else if (user.mobileNumber && user.countryCode) {
            const whatsappNumber = `whatsapp:+${user.countryCode}${user.mobileNumber}`;
             const whatsappFromNumber = `whatsapp:${process.env.TWILIO_PHONE_NUMBER}`;

            console.log("Twilio FROM number:", whatsappFromNumber); // ✅ Debugging के लिए
            console.log("Twilio TO number:", whatsappToNumber); 
            
            await client.messages.create({
                body: `Use this URL to reset your password: ${resetUrl}`,
                from: whatsappFromNumber,
                to: whatsappNumber
            });
            return res.status(200).json({ message: 'Password reset link sent to WhatsApp' });
        } else {
            return res.status(404).json({ message: 'User does not have a registered email or mobile number.' });
        }
    } catch (error) {
        if (user) { 
            user.resetPasswordToken = undefined;
            user.resetPasswordExpire = undefined;
            await user.save();
        }
        console.error('Forgot Password Error:', error);
        return res.status(500).json({ message: "Error sending email" });
    }
};
