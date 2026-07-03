import React, { useState } from "react";
import "./pages.css";
import axios from "axios";
import { Link } from "react-router-dom";

const Signin = () => {

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await axios.post(
      "http://localhost:3002/signin",
      user
    );

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    alert("Login Successful");

    // Redirect to Dashboard App
    window.location.href = "http://localhost:3001";

  } catch (err) {
    alert(
      err.response?.data?.message || "Login Failed"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="signin-page">
      <div className="signin-container">

        {/* Left Side */}

        <div className="signin-left">
          <img
            src="https://zerodha.com/static/images/account_open.svg"
            alt="Signin"
          />

          <h1>Welcome Back!</h1>

          <p>
            Sign in to manage your investments,
            place orders and track your portfolio
            anytime.
          </p>

          <div className="features">
            <div className="feature">
              Secure Login
            </div>

            <div className="feature">
              Live Market Tracking
            </div>

            <div className="feature">
              Zero Brokerage Delivery
            </div>
          </div>
        </div>

        {/* Right Side */}

        <div className="signin-right">
          <form
            className="signin-card"
            onSubmit={handleLogin}
          >
            <h2>Sign In</h2>

            <p>Login to your Zerodha account</p>

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={user.email}
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={user.password}
              onChange={handleChange}
            />

            <button
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

            <div className="divider">
              <span>OR</span>
            </div>

            <button
              type="button"
              className="google-btn"
            >
              Continue with Google
            </button>

            <div className="bottom-text">
              Don't have an account?
              <Link to="/signup">
                {" "}Create Account
              </Link>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Signin;