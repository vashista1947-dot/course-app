const express = require('express');
const router = express.Router();
const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Admin Signup Endpoint
router.post('/signup', async (req, res) => {
    try {
        const { email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Admin already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Force role to be 'admin'
        const newAdmin = new User({ 
            email, 
            password: hashedPassword, 
            role: 'admin' 
        });
        await newAdmin.save();

        res.status(201).json({ message: "Admin registered successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Admin Login Endpoint
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user and explicitly check if they are an admin
        const admin = await User.findOne({ email, role: 'admin' });
        if (!admin) {
            return res.status(400).json({ message: "Invalid Admin Email or Password" });
        }

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Admin Email or Password" });
        }

        const token = jwt.sign(
            { userId: admin._id, role: admin.role },
            'YOUR_JWT_SECRET_KEY',
            { expiresIn: '1d' }
        );

        res.status(200).json({ message: "Admin Login successful", token });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;