const {tokenData} = require('../models/tokens');

const logout = async(req, res) => {
    try {
        const {username} = req.body;
        
        if (!username) {
            return res.status(400).json({message: "Username is required"});
        }
        
        // Find and delete the token for the user
        const result = await tokenData.deleteOne({username: username});
        
        if (result.deletedCount === 0) {
            return res.status(400).json({message: "User not logged in"});
        }
        
        return res.json({message: "Logout successful"});
    } catch (error) {
        return res.status(500).json({message: "Server error"});
    }
};

module.exports = {
    logout
};