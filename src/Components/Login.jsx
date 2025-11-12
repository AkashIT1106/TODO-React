// Import necessary hooks and components from React and React Router
import React, { useState } from "react";
import "./Login.css";  // Import CSS styles for the Login component
import { useNavigate } from "react-router-dom";  // Hook for programmatic navigation

// Define the Login component
export default function Logn() {
  // State variables for email and password inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Hook to navigate to different routes
  const navigate = useNavigate();

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();  // Prevent default form submission behavior
    // Check if email or password is empty
    if (email.trim() === "" || password.trim() === "") {
      alert("Please fill all fields!");  // Show alert if fields are empty
    } else {
      alert(`Welcome, ${email}!`);  // Show welcome message with email
      navigate("/home");  // Navigate to the home page
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>LOGIN</h2>
        {/* Form for user login */}
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}  // Update email state on change
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}  // Update password state on change
            />
          </div>
          <button type="submit" className="login-btn">
            Login
          </button>
          <div className="links">
            <a href="#">Forgot Password?</a>
          </div>
        </form>
      </div>
    </div>
  );
}
