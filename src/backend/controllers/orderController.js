import Order from '../models/Order.js';
import Product from '../models/Product.js';
import mongoose from 'mongoose';

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  try {
    const { orderItems, shippingAddress, paymentMethod } = req.body;
    if (!req.user) return res.status(401).json({ message: 'Please sign in again.' });
    if (!Array.isArray(orderItems) || orderItems.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty.' });
    }
    if (!shippingAddress || !['name', 'line1', 'city', 'state', 'zip', 'country'].every(key =>
      typeof shippingAddress[key] === 'string' && shippingAddress[key].trim())) {
      return res.status(400).json({ message: 'Please complete your shipping address.' });
    }
    if (paymentMethod !== 'Cash on Delivery') {
      return res.status(400).json({ message: 'Only cash on delivery is available. Refresh checkout to continue.' });
    }

    const processedOrderItems = [];
    for (const item of orderItems) {
      if (!item || !Number.isInteger(item.quantity) || item.quantity < 1) {
        return res.status(400).json({ message: 'Please check the quantities in your cart.' });
      }
      let product = typeof item.product === 'string' && mongoose.Types.ObjectId.isValid(item.product)
        ? await Product.findById(item.product) : null;
      // Support carts saved before database IDs were used.
      if (!product && typeof item.name === 'string') {
        product = await Product.findOne({ name: item.name });
      }
      if (!product) {
        return res.status(400).json({ message: 'A product in your cart is no longer available. Remove it and add it again from Products.' });
      }
      processedOrderItems.push({
        product: product._id,
        name: product.name,
        image: product.images?.find(image => typeof image === 'string' && image.trim()) || '/assets/images/photo-unavailable.svg',
        price: product.price,
        quantity: item.quantity
      });
    }

    const round = value => Math.round(value * 100) / 100;
    const itemsPrice = round(processedOrderItems.reduce((sum, item) => sum + item.price * item.quantity, 0));
    const taxPrice = round(itemsPrice * 0.1);
    const shippingPrice = 5;
    const totalPrice = round(itemsPrice + taxPrice + shippingPrice);
    const order = new Order({
      user: req.user._id,
      orderItems: processedOrderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    });
    const createdOrder = await order.save();
    return res.status(201).json(createdOrder);
  } catch (error) {
    console.error('Order creation failed:', error.name);
    return res.status(500).json({ message: 'Could not save your order. Please try again.' });
  }
};

// @desc    Get orders for the authenticated customer only
// @route   GET /api/orders/mine
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ message: 'Please sign in again.' });
    const orders = await Order.find({ user: req.user._id })
      .select('orderItems itemsPrice taxPrice shippingPrice totalPrice paymentMethod isPaid status createdAt')
      .sort({ createdAt: -1 })
      .lean();
    return res.json(orders);
  } catch (error) {
    console.error('Customer order history failed:', error.name);
    return res.status(500).json({ message: 'Could not load your orders. Please try again.' });
  }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'id name email')
      .populate('orderItems.product', 'name price category')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private/Admin
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'id name email');
    if (order) {
      res.json(order);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id
// @access  Private/Admin
const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (order) {
      order.status = req.body.status || order.status;
      if (req.body.status === 'delivered') {
        order.isDelivered = true;
        order.deliveredAt = new Date();
      }
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete order
// @route   DELETE /api/orders/:id
// @access  Private/Admin
const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (order) {
      await order.remove();
      res.json({ message: 'Order removed' });
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { createOrder, getMyOrders, getOrders, getOrderById, updateOrderStatus, deleteOrder };
