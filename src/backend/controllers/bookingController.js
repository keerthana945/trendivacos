import Booking from '../models/Booking.js';
// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  try {
    const {
      service,
      date,
      time,
      notes,
      contactInfo
    } = req.body;
    const booking = new Booking({
      user: req.user._id,
      service,
      date,
      time,
      notes,
      contactInfo
    });
    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Get all bookings
// @route   GET /api/bookings/all
// @access  Private/Admin
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({}).populate('user', 'id name');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('user', 'name email');
    // Check if booking exists and belongs to user or user is admin
    if (booking && (booking.user._id.toString() === req.user._id.toString() || req.user.isAdmin)) {
      res.json(booking);
    } else {
      res.status(404).json({
        message: 'Booking not found'
      });
    }
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Update booking
// @route   PUT /api/bookings/:id
// @access  Private
const updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (booking && (booking.user.toString() === req.user._id.toString() || req.user.isAdmin)) {
      booking.service = req.body.service || booking.service;
      booking.date = req.body.date || booking.date;
      booking.time = req.body.time || booking.time;
      booking.status = req.body.status || booking.status;
      booking.notes = req.body.notes || booking.notes;
      booking.contactInfo = req.body.contactInfo || booking.contactInfo;
      const updatedBooking = await booking.save();
      res.json(updatedBooking);
    } else {
      res.status(404).json({
        message: 'Booking not found'
      });
    }
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (booking && (booking.user.toString() === req.user._id.toString() || req.user.isAdmin)) {
      booking.status = 'cancelled';
      const updatedBooking = await booking.save();
      res.json(updatedBooking);
    } else {
      res.status(404).json({
        message: 'Booking not found'
      });
    }
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Get logged in user bookings
// @route   GET /api/bookings
// @access  Private
const getBookingsByUser = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user._id
    });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Get available time slots for a date
// @route   POST /api/bookings/available-slots
// @access  Public
const getAvailableTimeSlots = async (req, res) => {
  try {
    const {
      date,
      serviceId
    } = req.body;
    // In a real app, this would check the database for existing bookings
    // and return only the available time slots
    // For demo purposes, we'll return mock data
    const timeSlots = [{
      id: 1,
      time: "09:00 AM",
      available: true
    }, {
      id: 2,
      time: "10:00 AM",
      available: true
    }, {
      id: 3,
      time: "11:00 AM",
      available: false
    }, {
      id: 4,
      time: "12:00 PM",
      available: true
    }, {
      id: 5,
      time: "01:00 PM",
      available: true
    }, {
      id: 6,
      time: "02:00 PM",
      available: false
    }, {
      id: 7,
      time: "03:00 PM",
      available: true
    }, {
      id: 8,
      time: "04:00 PM",
      available: true
    }, {
      id: 9,
      time: "05:00 PM",
      available: true
    }];
    res.json(timeSlots);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
export {
  createBooking,
  getBookings,
  getBookingById,
  updateBooking,
  cancelBooking,
  getBookingsByUser,
  getAvailableTimeSlots
};
