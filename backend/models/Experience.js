import mongoose from 'mongoose';

const slotSchema = new mongoose.Schema({
  date: {
    type: String,
    required: true
  },
  times: [{
    time: {
      type: String,
      required: true
    },
    available: {
      type: Number,
      required: true,
      default: 10
    },
    booked: {
      type: Number,
      default: 0
    }
  }]
});

const experienceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  about: {
    type: String,
    required: true
  },
  guide: {
    type: String,
    default: 'Certified guide'
  },
  safety: {
    type: String,
    default: 'Safety first with gear included'
  },
  minAge: {
    type: Number,
    default: 10
  },
  slots: [slotSchema]
}, {
  timestamps: true
});

export default mongoose.model('Experience', experienceSchema);
