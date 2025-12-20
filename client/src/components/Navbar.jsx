import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  
  // 1. Get the username from storage
  const username = localStorage.getItem('username');

  // 2. Handle Logout
  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('username');
    alert("Logged Out Successfully!");
    navigate('/login');
    window.location.reload(); // Refresh to update UI
  };

  return (
    <nav className="navbar">
      {/* Left Side: Logo */}
      <div className="navbar-logo">
        <Link to="/">IdeaShare</Link>
      </div>

      {/* Right Side: Links */}
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/explore">Explore</Link>
        <Link to="/add" className="btn-add">+ Add Idea</Link>

        {/* 3. CONDITIONAL RENDERING */}
        {username ? (
          /* If Logged In: Show Name + Logout */
          <div className="user-menu">
             <span className="welcome-text">Hi, {username}</span>
             <button onClick={handleLogout} className="btn-logout">Logout</button>
          </div>
        ) : (
          /* If Not Logged In: Show Login */
          <Link to="/login" className="btn-login">Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;