const express = require('express');
const router = express.Router();
const {
  addChild,
  getChildren,
  getChildById,
  updateChild,
  deleteChild
} = require('../controllers/childController');

// Verify token middleware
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

// All routes protected
router.post('/', verifyToken, addChild);
router.get('/', verifyToken, getChildren);
router.get('/:id', verifyToken, getChildById);
router.put('/:id', verifyToken, updateChild);
router.delete('/:id', verifyToken, deleteChild);

module.exports = router;