import { Link } from 'react-router-dom';
import React from 'react';
import './Home.css';
import heroImage from '../assets/student.jpg';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero-section">
        
        {/* Left Side: Text */}
        <div className="hero-text">
          <h1>Turn Your Ideas <br /> Into <span className="highlight">Reality</span></h1>
          <p>
            Share your creative ideas, collaborate with other students, 
            and build amazing projects together.
          </p>
          <Link to="/login">
          <button className="btn-start">Get Started</button>
          </Link>
        </div>

        {/* Right Side: Image */}
        <div className="hero-image">
          {/* Using a free illustration from Undraw (via a direct link) */}
          <img 
            src={heroImage}
            alt="Students Collaborating" 
          />
        </div>

      </div>
    </div>
  );
};

export default Home;




















