const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const MONGO_URI = 'mongodb://127.0.0.1:27017/vehiclebooking';
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB Compass locally');
    } catch (err) {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    }
};

module.exports = connectDB;
