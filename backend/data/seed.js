const fs = require('fs');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load env vars
dotenv.config({ path: './.env' });

// Load models
const Caterer = require('../models/catererModel');

// Connect to DB
mongoose.connect(process.env.MONGODB_URI);

const caterers = [
  {
    name: 'Gourmet Delights',
    location: 'New York, NY',
    pricePerPlate: 45,
    cuisines: ['Indian', 'Chinese'],
    rating: 4.8,
    image: 'https://res.cloudinary.com/mohitsingh8954/image/upload/v1775491981/imagew_nzrzwq.avif',
    description: 'Exquisite multi-cuisine catering for weddings, corporate events, and private parties. We specialize in blending traditional flavors with modern presentation.',
    isFeatured: true
  },
  {
    name: 'The Spice Route',
    location: 'Chicago, IL',
    pricePerPlate: 35,
    cuisines: ['Indian', 'Mughlai'],
    rating: 4.5,
    image: 'https://res.cloudinary.com/mohitsingh8954/image/upload/v1775491980/download_1_eabbw8.jpg',
    description: 'Authentic Indian catering bringing the rich heritage of spices to your table. Specializing in Biryanis and Tandoori delights.',
    isFeatured: true
  },
  {
    name: 'Oceanic Catering',
    location: 'Miami, FL',
    pricePerPlate: 55,
    cuisines: ['Seafood', 'Continental'],
    rating: 4.9,
    image: 'https://res.cloudinary.com/mohitsingh8954/image/upload/v1775491981/imagew_nzrzwq.avif',
    description: 'Fresh seafood experiences and continental classics. Perfect for beach weddings and high-end corporate galas.',
    isFeatured: false
  },
  {
    name: 'Garden Fresh Events',
    location: 'Austin, TX',
    pricePerPlate: 25,
    cuisines: ['Vegan', 'Italian'],
    rating: 4.2,
    image: 'https://res.cloudinary.com/mohitsingh8954/image/upload/v1775491980/download_1_eabbw8.jpg',
    description: 'Healthy, sustainable, and purely plant-based catering. We bring farm-to-table freshness to every event.',
    isFeatured: false
  },
  {
    name: 'Majestic Catering Services',
    location: 'San Francisco, CA',
    pricePerPlate: 65,
    cuisines: ['Continental', 'French'],
    rating: 4.7,
    image: 'https://res.cloudinary.com/mohitsingh8954/image/upload/v1775491981/imagew_nzrzwq.avif',
    description: 'Premium catering service focused on luxury events. Our chefs are trained in classical French techniques.',
    isFeatured: true
  },
  {
    name: 'Urban Eats',
    location: 'Seattle, WA',
    pricePerPlate: 30,
    cuisines: ['American', 'Fusion'],
    rating: 4.0,
    image: 'https://res.cloudinary.com/mohitsingh8954/image/upload/v1775491981/imagew_nzrzwq.avif',
    description: 'Trendy street food fusion and modern American classics. Great for casual events and office lunches.',
    isFeatured: false
  }
];

const importData = async () => {
  try {
    await Caterer.deleteMany();
    await Caterer.insertMany(caterers);
    console.log('Data Imported!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

const deleteData = async () => {
  try {
    await Caterer.deleteMany();
    console.log('Data Destroyed!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

if (process.argv[2] === '-i') {
  importData();
} else if (process.argv[2] === '-d') {
  deleteData();
}
