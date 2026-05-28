const Course = require('../models/course');
const userAuth = require('../middleware/userAuth');
const express = require('express');
const router = express.Router();
const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Signup Endpoint
router.post('/signup', async (req, res) => {
    try {
        const { email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ email, password: hashedPassword });
        await newUser.save();

        res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Login Endpoint
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid Email or Password" });
        }

        // 2. Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Email or Password" });
        }

        // 3. Generate JWT Token
        const token = jwt.sign(
            { userId: user._id, role: user.role },
            'YOUR_JWT_SECRET_KEY', // Secret key to sign the token
            { expiresIn: '1d' }
        );

        res.status(200).json({ message: "Login successful", token });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 1. View All Courses (Open route - No middleware needed)
router.get('/courses', async (req, res) => {
    try {
        const courses = await Course.find({});
        res.status(200).json({ courses });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. Purchase a Course (Secured with userAuth)
router.post('/purchase/:courseId', userAuth, async (req, res) => {
    try {
        const { courseId } = req.params;

        // Check if course exists
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        // Find user and add courseId to their purchasedCourses array
        const user = await User.findById(req.userId);
        
        // Avoid duplicate purchase
        if (user.purchasedCourses.includes(courseId)) {
            return res.status(400).json({ message: "You have already purchased this course" });
        }

        user.purchasedCourses.push(courseId);
        await user.save();

        res.status(200).json({ message: "Course purchased successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 3. View Purchased Courses (Secured with userAuth)
router.get('/purchasedCourses', userAuth, async (req, res) => {
    try {
        // user dhoondhein aur uske purchasedCourses ko actual data se populate karein
        const user = await User.findById(req.userId).populate('purchasedCourses');
        
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ purchasedCourses: user.purchasedCourses });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;