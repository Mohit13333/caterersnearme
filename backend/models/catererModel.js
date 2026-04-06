const mongoose = require('mongoose');

const catererSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a caterer name'],
    trim: true,
  },
  location: {
    type: String,
    required: [true, 'Please add a location'],
  },
  pricePerPlate: {
    type: Number,
    required: [true, 'Please add a price per plate'],
    min: [0, 'Price must be positive'],
  },
  cuisines: {
    type: [String],
    required: [true, 'Please add at least one cuisine'],
    validate: {
      validator: function(v) {
        return Array.isArray(v) && v.length > 0;
      },
      message: 'Cuisines should be a non-empty array',
    },
  },
  rating: {
    type: Number,
    required: true,
    min: [0, 'Min rating is 0'],
    max: [5, 'Max rating is 5'],
    default: 0,
  },
  image: {
    type: String,
    default: 'https://res.cloudinary.com/mohitsingh8954/image/upload/v1775491980/download_1_eabbw8.jpg',
  },
  description: {
    type: String,
    default: 'A professional catering service offering delicious dishes for your special events.',
  },
  isFeatured: {
    type: Boolean,
    default: false,
  }
}, {
  timestamps: true,
});

module.exports = mongoose.model('Caterer', catererSchema);
