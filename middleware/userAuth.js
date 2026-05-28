const jwt = require('jsonwebtoken');

function userAuth(req, res, next) {
    const token = req.headers.token;

    if (!token) {
        return res.status(403).json({ message: "Token missing. Access denied." });
    }

    try {
        const decoded = jwt.verify(token, 'YOUR_JWT_SECRET_KEY');
        
        // Ensure role student ho ya user ho (jo bhi apne signup me rakha hai)
        if (decoded.role === 'student' || !decoded.role) { 
            req.userId = decoded.userId;
            next();
        } else {
            res.status(403).json({ message: "You are not authorized as a Student" });
        }
    } catch (err) {
        res.status(403).json({ message: "Invalid or expired token" });
    }
}

module.exports = userAuth;