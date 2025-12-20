import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import axios from 'axios';
import './IdeaList.css';

const IdeaList = () => {
  const navigate = useNavigate(); // <--- FIXED: You were missing this!
  const [ideas, setIdeas] = useState([]);
  
  // State to track what the user is typing in the comment box for each idea
  const [commentInputs, setCommentInputs] = useState({});

  useEffect(() => {
    fetchIdeas();
  }, []);

  const fetchIdeas = async () => {
    try {
      const response = await axios.get('https://student-idea-platform.onrender.com/api/ideas');
      setIdeas(response.data);
    } catch (error) {
      console.error("Error fetching ideas:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this idea?")) {
        try {
            await axios.delete(`https://student-idea-platform.onrender.com/api/ideas/${id}`);
            setIdeas(ideas.filter(idea => idea._id !== id)); 
        } catch (error) {
            console.error("Error deleting:", error);
        }
    }
  };

  const handleLike = async (id) => {
    try {
      const response = await axios.put(`https://student-idea-platform.onrender.com/api/ideas/${id}/like`);
      setIdeas(ideas.map(idea => 
        idea._id === id ? { ...idea, likes: response.data.likes } : idea
      ));
    } catch (error) {
      console.error("Error liking:", error);
    }
  };

  // --- NEW: EDIT FUNCTION ---
  const handleEdit = (idea) => {
    // Send the user to the /add page, but pass the current idea data with them
    navigate('/add', { state: { idea } });
  };

  // --- NEW: COMMENT FUNCTIONS ---
  const handleCommentChange = (id, value) => {
    setCommentInputs({ ...commentInputs, [id]: value });
  };

  const submitComment = async (id) => {
    const text = commentInputs[id];
    if (!text) return;

    try {
      const response = await axios.post(`https://student-idea-platform.onrender.com/api/ideas/${id}/comment`, {
        text: text,
        username: "Student" // Hardcoded for now
      });
      
      // Update the specific idea with the new comment list
      setIdeas(ideas.map(idea => 
        idea._id === id ? response.data : idea
      ));
      
      // Clear the input box
      setCommentInputs({ ...commentInputs, [id]: "" });
    } catch (error) {
      console.error("Error commenting:", error);
    }
  };

  return (
    <div className="feed-container">
      <div className="feed-header">
        <h2>Latest Ideas</h2>
        <p>Discover what other students are building.</p>
      </div>

      <div className="ideas-grid">
        {ideas.map((idea) => (
          <div className="idea-card" key={idea._id}>
            
            {/* 1. Header */}
            <div className="card-header">
               <span className="category-tag">{idea.category}</span>
               <span className="date">{new Date(idea.createdAt).toLocaleDateString()}</span>
            </div>

            {/* 2. Content */}
            <h3>{idea.title}</h3>
            <p className="description">{idea.description}</p>
            <div className="tags-container">
                {idea.tags.map((tag, index) => (
                    <span key={index} className="tag">#{tag}</span>
                ))}
            </div>

            {/* 3. Action Buttons (Like, Edit, Delete) */}
            <div className="card-footer">
                <span className="author">By: {idea.username || "Student"}</span>
                <div className="action-buttons">
                  <button className="btn-like" onClick={() => handleLike(idea._id)}>
                      ❤️ {idea.likes}
                  </button>
                  
                  {/* NEW: Edit Button */}
                  <button className="btn-edit" onClick={() => handleEdit(idea)}>
                      ✏️ Edit
                  </button>

                  <button className="btn-delete" onClick={() => handleDelete(idea._id)}>
                      🗑️ Delete
                  </button>
                </div>
            </div>

            {/* 4. NEW: Comments Section */}
            <div className="comments-section">
                <h4>Comments</h4>
                <div className="comments-list">
                    {idea.comments && idea.comments.map((c, i) => (
                        <p key={i} className="comment">
                            <strong>{c.username}: </strong> {c.text}
                        </p>
                    ))}
                    {(!idea.comments || idea.comments.length === 0) && (
                        <p className="no-comments">No comments yet.</p>
                    )}
                </div>
                
                <div className="comment-input-box">
                    <input 
                        type="text" 
                        placeholder="Write a comment..." 
                        value={commentInputs[idea._id] || ""}
                        onChange={(e) => handleCommentChange(idea._id, e.target.value)}
                    />
                    <button onClick={() => submitComment(idea._id)}>Post</button>
                </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default IdeaList;