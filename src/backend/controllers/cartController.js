import User from '../models/User.js';
import Product from '../models/Product.js';
// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
  try {
    const {
      productId,
      quantity
    } = req.body;
    // In a real app, we would store the cart in a database
    // For this demo, we'll return a simulated response
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }
    // Simulate adding to cart
    res.status(201).json({
      message: 'Item added to cart',
      item: {
        id: product._id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        quantity
      }
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Get cart items
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
  try {
    // In a real app, we would fetch the cart from a database
    // For this demo, we'll return simulated data
    const cartItems = [{
      id: '60d21b4667d0d8992e610c85',
      name: 'Radiance Foundation',
      price: 39.99,
      image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af',
      quantity: 1
    }, {
      id: '60d21b4667d0d8992e610c86',
      name: 'Glow Serum',
      price: 54.99,
      image: 'https://images.unsplash.com/photo-1570194065650-d99fb4abbd90',
      quantity: 2
    }];
    res.json(cartItems);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Update cart item quantity
// @route   PUT /api/cart/:id
// @access  Private
const updateCartItem = async (req, res) => {
  try {
    const {
      quantity
    } = req.body;
    // In a real app, we would update the cart in a database
    // For this demo, we'll return a simulated response
    res.json({
      message: 'Cart updated',
      item: {
        id: req.params.id,
        quantity
      }
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Private
const removeFromCart = async (req, res) => {
  try {
    // In a real app, we would remove the item from the cart in a database
    // For this demo, we'll return a simulated response
    res.json({
      message: 'Item removed from cart',
      id: req.params.id
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
const clearCart = async (req, res) => {
  try {
    // In a real app, we would clear the cart in a database
    // For this demo, we'll return a simulated response
    res.json({
      message: 'Cart cleared'
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
export {
  addToCart,
  getCart,
  updateCartItem,
  removeFromCart,
  clearCart
};
