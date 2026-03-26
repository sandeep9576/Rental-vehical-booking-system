const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const vehicleRoutes = require('./vehicleRoutes');
const bookingRoutes = require('./bookingRoutes');

router.use('/vehicles', vehicleRoutes);
router.use('/bookings', bookingRoutes);
router.use('/', authRoutes);

module.exports = router;
