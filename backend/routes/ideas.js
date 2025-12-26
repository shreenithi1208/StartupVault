const express = require('express');
const Idea = require('../models/Idea');
const auth = require('../middleware/auth');
const router = express.Router();

// Get all ideas for user
router.get('/', auth, async (req, res) => {
  try {
    const ideas = await Idea.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(ideas);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new idea
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, category } = req.body;
    
    const idea = new Idea({
      title,
      description,
      category,
      user: req.user._id
    });

    await idea.save();
    res.status(201).json(idea);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update idea
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, description, category } = req.body;
    
    const idea = await Idea.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { title, description, category },
      { new: true }
    );

    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    res.json(idea);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete idea
router.delete('/:id', auth, async (req, res) => {
  try {
    const idea = await Idea.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!idea) {
      return res.status(404).json({ message: 'Idea not found' });
    }

    res.json({ message: 'Idea deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;