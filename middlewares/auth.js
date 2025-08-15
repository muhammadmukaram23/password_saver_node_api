const authenticateToken = (req, res, next) => {
    // Your hardcoded token (store this in .env in production)
    const HARDCODED_TOKEN = "1";
    
    // Get token from header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
    
    if (token !== HARDCODED_TOKEN) {
        return res.status(401).json({ message: 'Unauthorized - Invalid token' });
    }
    
    next(); // Proceed to the next middleware/route handler
};

module.exports = authenticateToken;