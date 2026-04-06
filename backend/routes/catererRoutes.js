const express = require('express');
const router = express.Router();

const {
  getCaterers,
  getCaterer,
  createCaterer,
} = require('../controllers/catererController');

router.route('/').get(getCaterers);
router.route('/:id').get(getCaterer);

// ✅ file upload route
router.post('/post', createCaterer);

module.exports = router;