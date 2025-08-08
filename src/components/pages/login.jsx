import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Footer } from "../pages/Footer";
import logo from "../data/images/logo.png";
import axios from "axios";

export const Login = ({ addToCart, setUser, clearCart }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/login`, formData);
      if (!response.data || !response.data.token || !response.data.user) {
        throw new Error("Invalid login response from server");
      }

      const { token, user, redirect_url, message } = response.data;
      

      if (!user.id) {
        throw new Error("User ID missing in login response");
      }

      setSuccess(message || "Login successful");

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (!clearCart) {
        console.warn("Login - clearCart prop is undefined");
        setError({ general: "Login succeeded, but cart clearing is not available." });
        return;
      }
      try {
        
        clearCart();
      } catch (cartClearError) {
        console.error("Login - clearCart error:", cartClearError);
        setError({ general: "Login succeeded, but failed to clear previous cart." });
        return;
      }

      // Set new user ID
      if (!setUser) {
        console.warn("Login - setUser prop is undefined");
        setError({ general: "Login succeeded, but user setup is not available." });
        return;
      }
      try {
        
        setUser(user.id);
      } catch (userSetError) {
        console.error("Login - setUser error:", userSetError);
        setError({ general: "Login succeeded, but failed to set user cart. Please try again." });
        return;
      }

      // Get returnUrl and cartDetails from query parameters
      let returnUrl = "/";
      let cartDetails = null;
      try {
        const urlParams = new URLSearchParams(location.search);
        returnUrl = urlParams.get("returnUrl") || redirect_url || "/";
        const cartDetailsRaw = urlParams.get("cartDetails");
        if (cartDetailsRaw) {
          cartDetails = JSON.parse(decodeURIComponent(cartDetailsRaw));
        }
      } catch (urlError) {
        console.error("Login - Error parsing URL params:", urlError);
        setError({ general: "Login succeeded, but URL parameters could not be processed." });
        return;
      }

      // If cartDetails exist, add to cart after login
      if (cartDetails && addToCart) {
        try {
          const { product, quantity, selectedSize, selectedColor } = cartDetails;
          addToCart(product, quantity, selectedSize, selectedColor);
          
        } catch (cartAddError) {
          console.error("Login - Error adding cart details:", cartAddError);
          setError({ general: "Login succeeded, but cart items could not be added." });
          return;
        }
      }

      // Perform redirect after a short delay
      setTimeout(() => {
        
        setSuccess(null);
        setError(null);
        navigate(returnUrl);
      }, 1000);
    } catch (err) {
      console.error("Login - API error:", err.response?.data || err.message);
      setSuccess(null);
      setError({
        general: err.response?.data.message || "Login failed. Please check your credentials and try again.",
      });
    }
  };

  return (
    <>
      <section className="login-section">
        <div className="login-container">
          <img
            src={logo}
            alt="Logo"
            data-aos="zoom-in-right"
            style={{ width: "200px", marginLeft: "58px" }}
            className="logo"
          />
          <h2>Login to KUTTO</h2>
          {success && <p className="success-message">{success}</p>}
          {error && (
            <div className="error-message">
              {error.general && <p>{error.general}</p>}
            </div>
          )}
          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </div>
            <button type="submit" className="login-button">
              Login
            </button>
          </form>
          <p className="signup-link">
            Don't have an account? <Link to="/register">Sign Up</Link>
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
};