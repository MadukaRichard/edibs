const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Order = require('../../models/Order');
const Rider = require('../../models/Rider');
const { protect, adminOnly } = require('../../middleware/auth');

router.use(protect, adminOnly);

router.get('/', async (req, res) => {
  try {
    const { status, page=1, limit=20 } = req.query;
    const q = status ? { status } : {};
    const orders = await Order.find(q)
      .populate('customer','name phone')
      .populate('rider','name phone')
      .sort('-createdAt')
      .skip((page-1)*limit).limit(Number(limit));
    const total = await Order.countDocuments(q);
    res.json({ orders, total });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id/status', [
  body('status').isIn(['pending_payment','pending','confirmed','preparing','in_transit','delivered','cancelled'])
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id,
      { status, ...(status==='delivered' ? { deliveredAt: new Date() } : {}) },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (status === 'delivered' && order.rider) {
      await Rider.findByIdAndUpdate(order.rider, { status: 'available' });
    }
    req.app.get('io').to(`order:${order._id}`).emit('order:status:update', { status, orderNumber: order.orderNumber });
    res.json(order);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Manual bank-transfer confirmation: admin checks their bank account, sees the
// money has actually landed, and only THEN a rider gets assigned to the order.
router.put('/:id/confirm-payment', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.paymentMethod !== 'bank_transfer') return res.status(400).json({ message: 'This order is not a bank-transfer order' });
    if (order.paymentStatus === 'paid') return res.status(400).json({ message: 'Payment already confirmed' });

    const rider = await Rider.findOne({ status:'available', isActive:true });
    if (!rider) return res.status(400).json({ message: 'No riders available right now — try again shortly' });

    order.paymentStatus = 'paid';
    order.paymentConfirmedAt = new Date();
    order.paymentConfirmedBy = req.user._id;
    order.status = 'confirmed';
    order.rider = rider._id;
    await order.save();
    await Rider.findByIdAndUpdate(rider._id, { status: 'on_delivery' });

    req.app.get('io').to(`rider:${rider._id}`).emit('new:order', { orderId:order._id, orderNumber:order.orderNumber, deliveryAddress:order.deliveryAddress, deliveryLocation:order.deliveryLocation });
    req.app.get('io').to(`order:${order._id}`).emit('order:status:update', { status: order.status, orderNumber: order.orderNumber });

    res.json(order);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/stats', async (req, res) => {
  try {
    const today = new Date(); today.setHours(0,0,0,0);
    const [totalToday, revenueArr, activeRiders, avgArr] = await Promise.all([
      Order.countDocuments({ createdAt:{ $gte:today } }),
      Order.aggregate([{ $match:{ createdAt:{ $gte:today }, status:'delivered' } },{ $group:{ _id:null, total:{ $sum:'$total' } } }]),
      Rider.countDocuments({ status:{ $in:['available','on_delivery'] }, isActive:true }),
      Order.aggregate([{ $match:{ status:'delivered' } },{ $group:{ _id:null, avgTime:{ $avg:'$estimatedDeliveryTime' } } }])
    ]);
    res.json({ ordersToday:totalToday, revenueToday:revenueArr[0]?.total||0, activeRiders, avgDeliveryTime:Math.round(avgArr[0]?.avgTime||18) });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
