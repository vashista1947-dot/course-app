const jwt = require('jsonwebtoken');

function adminAuth(req, res, next) {
    // Postman ya Frontend se token headers mein aayega
    const token = req.headers.token;

    if (!token) {
        return res.status(403).json({ message: "Token missing. Access denied." });
    }

    try {
        // Token ko decode karke verify karenge
        const decoded = jwt.verify(token, 'YOUR_JWT_SECRET_KEY');
        
        // Check karenge ki token admin ka hi hai na
        if (decoded.role === 'admin') {
            req.userId = decoded.userId; // Agle route logic ke liye userId save kar li
            next(); // Agar sab sahi hai to route execution aage badhao
        } else {
            res.status(403).json({ message: "You are not authorized as an Admin" });
        }
    } catch (err) {
        res.status(403).json({ message: "Invalid or expired token" });
    }
}

module.exports = adminAuth;