const fs = require('fs');
const path = require('path');
const Caterer = require('../models/catererModel');

const JSON_FILE_PATH = path.join(__dirname, '../data/caterers.json');

const getJsonData = () => {
  const data = fs.readFileSync(JSON_FILE_PATH, 'utf-8');
  return JSON.parse(data);
};

const isDbConnected = () => {
  return require('mongoose').connection.readyState === 1;
};

exports.getCaterers = async (req, res) => {
  try {
    if (!isDbConnected()) {
      let data = getJsonData();

      if (req.query.search) {
        data = data.filter(c => c.name.toLowerCase().includes(req.query.search.toLowerCase()));
      }

      if (req.query.cuisine) {
        data = data.filter(c => c.cuisines.includes(req.query.cuisine));
      }

      if (req.query.minPrice) {
        data = data.filter(c => c.pricePerPlate >= Number(req.query.minPrice));
      }
      if (req.query.maxPrice) {
        data = data.filter(c => c.pricePerPlate <= Number(req.query.maxPrice));
      }

      if (req.query.sort) {
        if (req.query.sort === 'price_asc') data.sort((a, b) => a.pricePerPlate - b.pricePerPlate);
        else if (req.query.sort === 'price_desc') data.sort((a, b) => b.pricePerPlate - a.pricePerPlate);
        else if (req.query.sort === 'rating_desc') data.sort((a, b) => b.rating - a.rating);
      }

      return res.status(200).json({
        success: true,
        count: data.length,
        pagination: {},
        data: data,
        source: 'json'
      });
    }

    // MONGO LOGIC
    let query;
    const reqQuery = { ...req.query };
    const removeFields = ['select', 'sort', 'page', 'limit', 'search', 'cuisine', 'minPrice', 'maxPrice'];
    removeFields.forEach((param) => delete reqQuery[param]);

    let queryStr = JSON.stringify(reqQuery);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, (match) => `$${match}`);

    query = Caterer.find(JSON.parse(queryStr));

    if (req.query.search) {
      query = query.find({ name: new RegExp(req.query.search, 'i') });
    }
    if (req.query.cuisine) {
      query = query.find({ cuisines: { $in: [req.query.cuisine] } });
    }
    if (req.query.minPrice) {
      query = query.find({ pricePerPlate: { $gte: Number(req.query.minPrice) } });
    }
    if (req.query.maxPrice) {
      query = query.find({ pricePerPlate: { $lte: Number(req.query.maxPrice) } });
    }

    if (req.query.sort) {
      let sortBy = '';
      if (req.query.sort === 'price_asc') sortBy = 'pricePerPlate';
      else if (req.query.sort === 'price_desc') sortBy = '-pricePerPlate';
      else if (req.query.sort === 'rating_desc') sortBy = '-rating';
      else sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    const caterers = await query;

    res.status(200).json({
      success: true,
      count: caterers.length,
      data: caterers,
      source: 'mongodb'
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

exports.getCaterer = async (req, res) => {
  try {
    if (!isDbConnected()) {
      const data = getJsonData();
      const caterer = data.find(c => c.id === req.params.id);
      if (!caterer) return res.status(404).json({ success: false, error: 'Caterer not found' });
      return res.status(200).json({ success: true, data: caterer, source: 'json' });
    }

    const caterer = await Caterer.findById(req.params.id);
    if (!caterer) return res.status(404).json({ success: false, error: 'Caterer not found' });
    res.status(200).json({ success: true, data: caterer, source: 'mongodb' });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

exports.createCaterer = async (req, res) => {
  try {
    const {
      name,
      location,
      pricePerPlate,
      cuisines,
      rating,
      image,
      description
    } = req.body;

    if (!name || !location || !pricePerPlate || !cuisines || !rating) {
      return res.status(400).json({
        success: false,
        error: "Required fields: name, location, pricePerPlate, cuisines, rating"
      });
    }

    if (typeof name !== "string" || typeof location !== "string") {
      return res.status(400).json({
        success: false,
        error: "Name and location must be strings"
      });
    }

    if (isNaN(pricePerPlate) || Number(pricePerPlate) <= 0) {
      return res.status(400).json({
        success: false,
        error: "pricePerPlate must be a positive number"
      });
    }

    if (!Array.isArray(cuisines) || cuisines.length === 0) {
      return res.status(400).json({
        success: false,
        error: "cuisines must be a non-empty array"
      });
    }

    if (isNaN(rating) || rating < 0 || rating > 5) {
      return res.status(400).json({
        success: false,
        error: "rating must be between 0 and 5"
      });
    }

    if (image && typeof image !== "string") {
      return res.status(400).json({
        success: false,
        error: "image must be a string URL"
      });
    }

    if (description && typeof description !== "string") {
      return res.status(400).json({
        success: false,
        error: "description must be a string"
      });
    }

    const newData = {
      ...req.body,
      pricePerPlate: Number(pricePerPlate),
      rating: Number(rating)
    };

    if (!isDbConnected()) {
      const data = getJsonData();
      const newCaterer = {
        id: (data.length + 1).toString(),
        ...newData
      };

      data.push(newCaterer);
      fs.writeFileSync(JSON_FILE_PATH, JSON.stringify(data, null, 2));

      return res.status(201).json({
        success: true,
        data: newCaterer,
        source: "json"
      });
    }

    const caterer = await Caterer.create(newData);

    res.status(201).json({
      success: true,
      data: caterer,
      source: "mongodb"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

