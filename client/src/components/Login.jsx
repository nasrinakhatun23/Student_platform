import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // Import axios
import './Login.css';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true); 
  const navigate = useNavigate();

  // State for form inputs
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        // --- LOG IN LOGIC ---
        const response = await axios.post('https://student-idea-platform.onrender.com/api/auth/login', {
            email: formData.email,
            password: formData.password
        });
        
        // Save user info to LocalStorage so the app remembers them
        localStorage.setItem('user', JSON.stringify(response.data));
        localStorage.setItem('username', response.data.username); // Helper for other pages
        
        alert("Logged In Successfully! 🎉");
        window.location.href = '/explore';

      } else {
        // --- SIGN UP LOGIC ---
        await axios.post('https://student-idea-platform.onrender.com/api/auth/register', formData);
        
        alert("Account Created! Please Log In now.");
        setIsLogin(true); // Switch to login mode
      }
    } catch (error) {
      console.error(error);
      // Show the error message from the backend (like "Wrong password")
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="overlay">
          <h1>IdeaShare</h1>
          <p className="quote">"Every big idea starts with a small step."</p>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="subtitle">
            {isLogin ? 'Please enter your details.' : 'Join us to start sharing ideas.'}
          </p>

          <form onSubmit={handleSubmit}>
            {/* Show Username field only for Sign Up */}
            {!isLogin && (
              <div className="input-group">
                <label>Full Name</label>
                <input 
                    type="text" 
                    name="username" 
                    placeholder="John Doe" 
                    onChange={handleChange}
                    required={!isLogin} 
                />
              </div>
            )}

            <div className="input-group">
              <label>Email</label>
              <input 
                  type="email" 
                  name="email"
                  placeholder="student@college.edu" 
                  onChange={handleChange}
                  required 
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input 
                  type="password" 
                  name="password"
                  placeholder="••••••••" 
                  onChange={handleChange}
                  required 
              />
            </div>

            <button type="submit" className="btn-auth">
              {isLogin ? 'Log In' : 'Sign Up'}
            </button>
          </form>

          <p className="switch-text">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Sign up' : 'Log in'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;