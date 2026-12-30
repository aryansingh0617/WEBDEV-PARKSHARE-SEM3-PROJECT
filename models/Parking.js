const mongoose = require('mongoose');
const parkingSchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true, maxlength: 100 },
  address: { type: String, required: true, trim: true, maxlength: 180 },
  city: { type: String, required: true, trim: true, index: true },
  description: { type: String, required: true, trim: true, maxlength: 800 },
  pricePerHour: { type: Number, required: true, min: 1 },
  parkingType: { type: String, enum: ['covered', 'open'], required: true },
  vehicleType: { type: String, required: true, trim: true },
  availableDays: { type: [String], default: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'] },
  availableFrom: { type: String, required: true },
  availableTo: { type: String, required: true },
  image: { type: String, trim: true, default: '' },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('Parking', parkingSchema);
