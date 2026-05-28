const mongoose = require('mongoose'); // imports mongoose lib
require('dotenv').config(); // helps to acces MONGO_URI from .env file

const connectDB = async () => { // Defines async func cox connecting DB takes time
    try {
        await mongoose.connect(process.env.MONGO_URI) // awaits execution until mongoose establishes connection to the db using .env
        console.log('MongoDB connected');
    } catch (err) {
        console.error('Database connection failed:', err.message);
        process.exit(1) ; // shuts down the entire node.js , status code 1 tells the app failed ude to critical error.
    }
};

module.exports = connectDB ; // makes other files can import and use it via require()