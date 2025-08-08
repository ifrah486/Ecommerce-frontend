import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Footer } from "../pages/Footer";
import logo from "../data/images/logo.png";
import axios from "axios";

export const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    role: "customer",
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const history = useNavigate();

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
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/register`, formData);
      const { token, user } = response.data;

      setSuccess(response.data.message);
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user)); // Store user data

      // Redirect to login page after a short delay
      setTimeout(() => history.push("/login"), 2000);
    } catch (err) {
      if (err.response && err.response.data.errors) {
        setError(err.response.data.errors);
      } else {
        setError({ general: "Registration failed. Please try again." });
      }
      console.error("Registration error:", err.response?.data);
    }
  };

  return (
    <>
      <section className="register-section">
        <div className="register-container">
          <img
            src={logo}
            alt="Logo"
            data-aos="zoom-in-right"
            style={{ width: "200px", marginLeft: "58px" }}
            className="logo"
          />
          <h2>Register with KUTTO</h2>
          {success && <p className="success-message">{success}</p>}
          {error && (
            <div className="error-message">
              {error.general ? (
                <p>{error.general}</p>
              ) : (
                Object.keys(error).map((key) => (
                  <p key={key}>{`${key}: ${error[key][0]}`}</p>
                ))
              )}
            </div>
          )}
          <form onSubmit={handleSubmit} className="register-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>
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
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
              />
            </div>
            <div className="form-group">
              <label htmlFor="address">Address</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your address"
                rows="2"
              />
            </div>
            <div className="form-group">
              <label htmlFor="role">Role</label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="customer">Customer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <button type="submit" className="register-button">
              Register
            </button>
          </form>
          <p className="login-link">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
};