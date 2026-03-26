const Booking = require('../models/Booking');

exports.confirmBooking = async (req, res) => {
    const { vehicleName, vehiclePrice, dlNumber, mobile, days, totalPrice, userEmail, fromDate, toDate } = req.body;
    
    try {
        // --- Availability Check ---
        const newStart = new Date(fromDate);
        const newEnd = new Date(toDate);

        // Find any existing booking for the SAME vehicle that OVERLAPS with requested dates
        const conflictingBooking = await Booking.findOne({
            vehicleName: vehicleName,
            $or: [
                { fromDate: { $lte: newEnd }, toDate: { $gte: newStart } }
            ]
        });

        if (conflictingBooking) {
            return res.status(400).json({ 
                error: `This vehicle is already booked from ${new Date(conflictingBooking.fromDate).toLocaleDateString()} to ${new Date(conflictingBooking.toDate).toLocaleDateString()}.` 
            });
        }

        const booking = new Booking({
            vehicleName, 
            vehiclePrice, 
            dlNumber, 
            mobile, 
            days, 
            totalPrice, 
            userEmail,
            fromDate: newStart,
            toDate: newEnd
        });

        await booking.save();
        res.json({ message: 'Booking strictly confirmed and saved in DB!' });
    } catch (err) {
        console.error('Booking Error:', err);
        res.status(500).json({ error: 'Server error saving booking' });
    }
};

exports.getBookings = async (req, res) => {
    try {
        const email = req.query.email;
        let query = {};
        if (email) query.userEmail = email;
        const bookings = await Booking.find(query).sort({ createdAt: -1 });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ error: 'Server error fetching bookings' });
    }
};
