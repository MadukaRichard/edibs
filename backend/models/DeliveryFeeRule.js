const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  baseFee:          { type: Number, default: 500 },
  baseFeeMaxKm:     { type: Number, default: 2 },
  perKmRate:        { type: Number, default: 80 },
  peakHourSurcharge:{ type: Number, default: 100 },
  peakHours:        { type: [String], default: ['07:00-09:00','17:00-20:00'] },
  maxRadiusKm:      { type: Number, default: 15 },
  freeDeliveryThreshold: { type: Number, default: 15000 },
  isActive:         { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('DeliveryFeeRule', schema);
