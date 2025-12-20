const mongoose = require('mongoose');

const IdeaSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  tags: {
    type: [String],
  },
  category: {
    type: String,
    default: 'General',
  },
  username: {
    type: String,
    required: false, 
  },
  likes: {
    type: Number,
    default: 0,
  },
  // --- NEW: COMMENTS ARRAY ---
  comments: [
    {
      text: String,
      username: String,
      createdAt: { type: Date, default: Date.now }
    }
  ],
  // ---------------------------
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Idea', IdeaSchema);