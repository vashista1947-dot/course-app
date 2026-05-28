const express = require('express');
const router = express.Router();
const User = require('../models/user');
const Course = require('../models/course');
const adminAuth = require('../middleware/adminAuth');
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

// Create Course Endpoint (Secured with adminAuth)
router.post('/course', adminAuth, async (req, res) => {
    try {
        const { title, description, price, imageUrl} = req.body;

        const newCourse = new Course({
            title,
            description,
            price,
            imageUrl,
            creatorId: req.userId // Yeh id h उनके token se mil rahi hai jo middleware ne set ki thi
        });

        await newCourse.save();
        res.status(201).json({ message: "Course created successfully", courseId: newCourse._id });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update Course Endpoint (Secured with adminAuth)
router.put('/course/:courseId', adminAuth, async (req, res) => {
    try {
        const { courseId } = req.params;
        const { title, description, price, imageUrl } = req.body;

        // Course dhoondhein aur update karein agar wo isi admin ne banaya hai
        const updatedCourse = await Course.findOneAndUpdate(
            { _id: courseId, creatorId: req.userId }, 
            { title, description, price, imageUrl },
            { new: true } // Taaki response mein updated data mile
        );

        if (!updatedCourse) {
            return res.status(404).json({ message: "Course not found or you are not authorized to update this course" });
        }

        res.status(200).json({ message: "Course updated successfully", course: updatedCourse });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;