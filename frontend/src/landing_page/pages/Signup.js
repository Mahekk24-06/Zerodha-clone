import React, { useState } from "react";
import "./pages.css";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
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

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://localhost:3002/signup",
      user
    );

    alert(res.data.message);

    navigate("/signin");
  } catch (err) {
    alert(err.response.data.message);
  }
};

  return (
    <div className="signup-page">

      <div className="signup-container">

        {/* Left Section */}

        <div className="signup-left">

          <img
            src="Media/Images/account_open.svg"
            alt="Signup Illustration"
          />

          <h1>
            Open a free demat and trading account online
          </h1>

          <p>
            Invest in Stocks, Mutual Funds, ETFs, IPOs and
            more. Join millions of investors who trust
            Zerodha.
          </p>

          <div className="features">

            <div className="feature">
              Free Account Opening
            </div>

            <div className="feature">
              Zero Brokerage on Equity Delivery
            </div>

            <div className="feature">
              Trusted by 1+ Crore Investors
            </div>

          </div>

        </div>

        {/* Right Section */}

        <div className="signup-right">

          <form
            className="signup-card"
            onSubmit={handleSubmit}
          >

            <h2>Create Account</h2>

            <p>Join Zerodha today</p>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={user.name}
              onChange={handleChange}
            />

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
              {loading
                ? "Creating..."
                : "Create Account"}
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
              Already have an account?
              <Link to="/signin">
                {" "}
                Sign In
              </Link>
            </div>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Signup;