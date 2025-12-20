import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom'; // useLocation helps us get data passed from the feed
import './AddIdea.css';

const AddIdea = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if we were sent here to EDIT an existing idea
  const isEditing = location.state && location.state.idea;
  const existingIdea = isEditing ? location.state.idea : null;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: '',
    category: 'General',
    username: localStorage.getItem('username') || 'Anonymous'
  });

  // If Editing, fill the form with existing data immediately
  useEffect(() => {
    if (isEditing) {
      setFormData({
        title: existingIdea.title,
        description: existingIdea.description,
        tags: existingIdea.tags.join(', '), // Convert array back to string
        category: existingIdea.category,
        username: existingIdea.username
      });
    }
  }, [isEditing, existingIdea]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const dataToSend = {
        ...formData,
        tags: formData.tags.split(',').map(tag => tag.trim()) 
      };

      if (isEditing) {
        // UPDATE existing idea (PUT)
        await axios.put(`/api/ideas/${existingIdea._id}`, dataToSend);
        alert('Idea Updated Successfully! ✏️');
      } else {
        // CREATE new idea (POST)
        await axios.post('https://student-idea-platform.onrender.com/api/ideas', dataToSend);
        alert('Idea Added Successfully! 🚀');
      }
      
      navigate('/explore'); // Go back to feed
    } catch (error) {
      console.error(error);
      alert('Something went wrong.');
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>{isEditing ? 'Edit Your Idea' : 'Share Your Idea'}</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" rows="5" value={formData.description} onChange={handleChange} required></textarea>
          </div>

          <div className="form-group">
            <label>Tags</label>
            <input type="text" name="tags" value={formData.tags} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select name="category" value={formData.category} onChange={handleChange}>
              <option value="General">General</option>
              <option value="Tech">Tech</option>
              <option value="Design">Design</option>
            </select>
          </div>

          <button type="submit" className="btn-submit">
            {isEditing ? 'Update Idea' : 'Submit Idea'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddIdea;