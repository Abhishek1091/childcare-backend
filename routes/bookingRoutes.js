const express = require('express');
const router = express.Router();
const {
  createBooking,
  getBookings,
  getBookingById,
  updateBooking,
  cancelBooking
} = require('../controllers/bookingController');

const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  const jwt = require('jsonwebtoken');
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Invalid token' });
    req.userId = decoded.userId;
    next();
  });
};

router.post('/', verifyToken, createBooking);
router.get('/', verifyToken, getBookings);
router.get('/:id', verifyToken, getBookingById);
router.put('/:id', verifyToken, updateBooking);
router.put('/:id/cancel', verifyToken, cancelBooking);

module.exports = router;