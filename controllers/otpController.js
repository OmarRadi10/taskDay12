const {usersData} = require('../models/users');
const {tokenData} = require('../models/tokens');
const bcrypt = require('bcrypt');

const sendOtp = async(req, res) => {
    try {
        const {username} = req.body;
        
        if (!username) {
            return res.status(400).json({message: "Username is required"});
        }
        
        const user = await usersData.findOne({username: username});
        if (!user) {
            return res.status(404).json({message: "User not found"});
        }
        
        // Generate a random 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000);
        

        user.otp = otp;
        user.otpExpiry = Date.now() + 5 * 60 * 1000;
        await user.save();
        
        return res.json({message: "OTP sent successfully", otp: otp}); 
    } catch (error) {
        return res.status(500).json({message: "Server error"});
    }
};

const resetPassword = async(req, res) => {
    try {
        const {username, otp, newPassword} = req.body;
        
        if (!username || !otp || !newPassword) {
            return res.status(400).json({message: "All fields are required"});
        }
        
        const user = await usersData.findOne({username: username});
        if (!user) {
            return res.status(404).json({message: "User not found"});
        }
        

        if (!user.otp || user.otp !== parseInt(otp) || !user.otpExpiry || user.otpExpiry < Date.now()) {
            return res.status(400).json({message: "Invalid or expired OTP"});
        }
        
        const hashPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashPassword;
        user.otp = undefined;
        user.otpExpiry = undefined;
        await user.save();
        
        return res.json({message: "Password reset successfully"});
    } catch (error) {
        return res.status(500).json({message: "Server error"});
    }
};

module.exports = {
    sendOtp,
    resetPassword
};