import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { body, validationResult } from 'express-validator';
import Experience from './models/Experience.js';
import Booking from './models/Booking.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bookit')
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Helper function to generate booking ID
const generateBookingId = () => {
  const prefix = 'BK';
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}${timestamp}${random}`;
};

// Promo codes configuration
const PROMO_CODES = {
  'SAVE10': { type: 'percentage', value: 10 },
  'FLAT100': { type: 'flat', value: 100 },
  'WELCOME20': { type: 'percentage', value: 20 },
  'FIRST50': { type: 'flat', value: 50 }
};

// Routes

// GET /experiences - Get all experiences with optional search
app.get('/api/experiences', async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};

    if (search) {
      query = {
        $or: [
          { title: { $regex: search, $options: 'i' } },
          { location: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ]
      };
    }

    const experiences = await Experience.find(query).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: experiences.length,
      data: experiences
    });
  } catch (error) {
    console.error('Error fetching experiences:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching experiences',
      error: error.message
    });
  }
});

// GET /experiences/:id - Get single experience details
app.get('/api/experiences/:id', async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);
    
    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    res.json({
      success: true,
      data: experience
    });
  } catch (error) {
    console.error('Error fetching experience:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching experience',
      error: error.message
    });
  }
});

// POST /promo/validate - Validate promo code
app.post('/api/promo/validate', async (req, res) => {
  try {
    const { code, subtotal } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        message: 'Promo code is required'
      });
    }

    const promoCode = code.toUpperCase();
    const promo = PROMO_CODES[promoCode];

    if (!promo) {
      return res.status(404).json({
        success: false,
        message: 'Invalid promo code'
      });
    }

    let discount = 0;
    if (promo.type === 'percentage') {
      discount = (subtotal * promo.value) / 100;
    } else if (promo.type === 'flat') {
      discount = Math.min(promo.value, subtotal);
    }

    res.json({
      success: true,
      data: {
        code: promoCode,
        discount: Math.round(discount),
        type: promo.type,
        value: promo.value
      }
    });
  } catch (error) {
    console.error('Error validating promo code:', error);
    res.status(500).json({
      success: false,
      message: 'Error validating promo code',
      error: error.message
    });
  }
});

// POST /bookings - Create a new booking
app.post('/api/bookings', [
  body('experienceId').notEmpty().withMessage('Experience ID is required'),
  body('fullName').notEmpty().trim().withMessage('Full name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('date').notEmpty().withMessage('Date is required'),
  body('time').notEmpty().withMessage('Time is required'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { experienceId, fullName, email, date, time, quantity, promoCode } = req.body;

    // Check if experience exists
    const experience = await Experience.findById(experienceId);
    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    // Find the slot and time
    const slot = experience.slots.find(s => s.date === date);
    if (!slot) {
      return res.status(400).json({
        success: false,
        message: 'Selected date is not available'
      });
    }

    const timeSlot = slot.times.find(t => t.time === time);
    if (!timeSlot) {
      return res.status(400).json({
        success: false,
        message: 'Selected time is not available'
      });
    }

    // Check availability
    const availableSpots = timeSlot.available - timeSlot.booked;
    if (availableSpots < quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${availableSpots} spots available for this time slot`
      });
    }

    // Calculate pricing
    const subtotal = experience.price * quantity;
    let discount = 0;

    if (promoCode) {
      const promo = PROMO_CODES[promoCode.toUpperCase()];
      if (promo) {
        if (promo.type === 'percentage') {
          discount = (subtotal * promo.value) / 100;
        } else if (promo.type === 'flat') {
          discount = Math.min(promo.value, subtotal);
        }
      }
    }

    const afterDiscount = subtotal - discount;
    const taxes = Math.round(afterDiscount * 0.06); // 6% tax
    const total = afterDiscount + taxes;

    // Update slot availability
    timeSlot.booked += quantity;
    await experience.save();

    // Create booking
    const bookingId = generateBookingId();
    const booking = new Booking({
      bookingId,
      experienceId: experience._id,
      experienceName: experience.title,
      fullName,
      email,
      date,
      time,
      quantity,
      subtotal,
      taxes,
      total: Math.round(total),
      promoCode: promoCode ? promoCode.toUpperCase() : null,
      discount: Math.round(discount),
      status: 'confirmed'
    });

    await booking.save();

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: booking
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating booking',
      error: error.message
    });
  }
});

// GET /bookings/:bookingId - Get booking details
app.get('/api/bookings/:bookingId', async (req, res) => {
  try {
    const booking = await Booking.findOne({ bookingId: req.params.bookingId });
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Error fetching booking:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching booking',
      error: error.message
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 API available at http://localhost:${PORT}/api`);
});

export default app;
