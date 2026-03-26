const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = 5000;

// Connect to Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Main API Route
app.use('/api', apiRoutes);

// Server Listen
app.listen(PORT, () => console.log(`Backend server (V2 Modular) running on port ${PORT}`));
