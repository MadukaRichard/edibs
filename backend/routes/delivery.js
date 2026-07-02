const express = require('express');
const router = express.Router();
const { calculateDeliveryFee } = require('../services/deliveryFeeService');
const Rider = require('../models/Rider');

router.post('/calculate-fee', async (req, res) => {
  try {
    const { customerLat, customerLng, orderSubtotal } = req.body;
    const rider = await Rider.findOne({ status:'available', isActive:true });
    if (!rider) return res.status(404).json({ message: 'No riders available' });
    const result = await calculateDeliveryFee({ riderLat:rider.location.lat, riderLng:rider.location.lng, customerLat, customerLng, orderSubtotal });
    if (result.error) return res.status(400).json({ message: result.error });
    res.json({ ...result, rider:{ id:rider._id, name:rider.name, location:rider.location } });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
