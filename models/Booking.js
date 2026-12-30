const mongoose = require('mongoose');
const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  parkingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Parking', required: true },
  bookingDate: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  duration: { type: Number, required: true, min: 0.25 },
  totalAmount: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ['confirmed','cancelled','completed'], default: 'confirmed' }
}, { timestamps: true });
bookingSchema.index({ parkingId: 1, bookingDate: 1, status: 1 });
module.exports = mongoose.model('Booking', bookingSchema);
