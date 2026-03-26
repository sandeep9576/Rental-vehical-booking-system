const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  vehicleName: { type: String, required: true },
  vehiclePrice: { type: String, required: true },
  dlNumber: { type: String, required: true },
  mobile: { type: String, required: true },
  days: { type: Number, required: true },
  totalPrice: { type: String, required: true },
  userEmail: { type: String, required: true },
  fromDate: { type: Date, required: true },
  toDate: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
