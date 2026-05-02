const Child = require('../models/Child');

// ADD CHILD
exports.addChild = async (req, res) => {
  try {
    const { name, age, gender, allergies, specialNeeds } = req.body;

    const child = new Child({
      name,
      age,
      gender,
      allergies,
      specialNeeds,
      parent: req.userId
    });

    await child.save();
    res.status(201).json({ message: 'Child added successfully', child });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET ALL CHILDREN (for logged in parent)
exports.getChildren = async (req, res) => {
  try {
    const children = await Child.find({ parent: req.userId });
    res.status(200).json(children);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET SINGLE CHILD
exports.getChildById = async (req, res) => {
  try {
    const child = await Child.findById(req.params.id);
    if (!child) {
      return res.status(404).json({ message: 'Child not found' });
    }
    res.status(200).json(child);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// UPDATE CHILD
exports.updateChild = async (req, res) => {
  try {
    const child = await Child.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!child) {
      return res.status(404).json({ message: 'Child not found' });
    }
    res.status(200).json({ message: 'Child updated successfully', child });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// DELETE CHILD
exports.deleteChild = async (req, res) => {
  try {
    const child = await Child.findByIdAndDelete(req.params.id);
    if (!child) {
      return res.status(404).json({ message: 'Child not found' });
    }
    res.status(200).json({ message: 'Child deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};