import React, { useState } from "react";
import { registerUser } from "../services/authService";

function Register({ onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await registerUser(formData);

     setMessage("Registration successful! Redirecting to Login...");

setFormData({
  name: "",
  email: "",
  password: ""
});

setTimeout(() => {
  onSwitchToLogin();
}, 1500);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>

        <h1>Employee Management</h1>
        <h2>Create Account</h2>
        <p>Register to access the management system</p>

        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Minimum 8 characters"
          value={formData.password}
          onChange={handleChange}
          minLength="8"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creating Account..." : "Register"}
        </button>

        {message && <p>{message}</p>}

        <p>
          Already have an account?{" "}
          <button
            type="button"
            onClick={onSwitchToLogin}
          >
            Login
          </button>
        </p>

      </form>
    </div>
  );
}

export default Register;