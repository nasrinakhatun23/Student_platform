const express = require('express');
const router = express.Router();
const Idea = require('../models/Idea'); // Import the Blueprint we just made

// 1. GET ALL IDEAS
// URL: http://localhost:5000/api/ideas
router.get('/', async (req, res) => {
  try {
    const ideas = await Idea.find(); // Ask MongoDB for everything
    res.json(ideas); // Send the list back to the frontend
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. ADD A NEW IDEA
// URL: http://localhost:5000/api/ideas
router.post('/', async (req, res) => {
  // Create a new Idea object using the data sent from Frontend
  const newIdea = new Idea({
    title: req.body.title,
    description: req.body.description,
    tags: req.body.tags,
    category: req.body.category,
    username: req.body.username
  });

  try {
    const savedIdea = await newIdea.save(); // Save to MongoDB
    res.status(201).json(savedIdea); // Send back the saved idea as confirmation
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 3. DELETE AN IDEA
// URL: http://localhost:5000/api/ideas/:id
router.delete('/:id', async (req, res) => {
    try {
        await Idea.findByIdAndDelete(req.params.id);
        res.json({ message: 'Idea deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 4. INCREASE LIKES
// URL: http://localhost:5000/api/ideas/:id/like
router.put('/:id/like', async (req, res) => {
    try {
        const idea = await Idea.findById(req.params.id);
        idea.likes += 1; // Add 1 like
        const updatedIdea = await idea.save();
        res.json(updatedIdea); // Send back the updated idea
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 5. EDIT AN IDEA (Update)
// URL: http://localhost:5000/api/ideas/:id
router.put('/:id', async (req, res) => {
    try {
        const { title, description, tags, category } = req.body;
        
        // Find the idea and update it
        const updatedIdea = await Idea.findByIdAndUpdate(
            req.params.id, 
            { title, description, tags, category }, 
            { new: true } // Return the updated version, not the old one
        );
        
        res.json(updatedIdea);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 6. ADD A COMMENT
// URL: http://localhost:5000/api/ideas/:id/comment
router.post('/:id/comment', async (req, res) => {
    try {
        const idea = await Idea.findById(req.params.id);
        
        // Add the new comment to the array
        const newComment = {
            text: req.body.text,
            username: req.body.username || "Guest"
        };
        
        idea.comments.push(newComment); // Push to array
        await idea.save(); // Save to database
        
        res.json(idea); // Send back the updated idea
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;






