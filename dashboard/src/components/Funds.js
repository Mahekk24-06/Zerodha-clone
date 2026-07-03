import React from "react";
import { Link } from "react-router-dom";
import "../index.css";

const Funds = () => {
  return (
    <div className="funds-page">

      <div className="funds-header">
        <div>
          <h2>Funds</h2>
          <p>Manage your trading balance and transfers</p>
        </div>

        <div className="fund-buttons">
          <Link className="btn add-btn">Add Funds</Link>
          <Link className="btn withdraw-btn">Withdraw</Link>
        </div>
      </div>

      <div className="fund-summary">

        <div className="fund-summary-card">
          <h4>Available Margin</h4>
          <h2>₹4,043.10</h2>
        </div>

        <div className="fund-summary-card">
          <h4>Used Margin</h4>
          <h2>₹3,757.30</h2>
        </div>

        <div className="fund-summary-card">
          <h4>Available Cash</h4>
          <h2>₹4,043.10</h2>
        </div>

      </div>

      <div className="fund-content">

       <div className="equity-card">

  <h3>Equity</h3>

  <div className="equity-summary">

    <div className="summary-box">
      <p>Available Margin</p>
      <h2>₹4,043.10</h2>
    </div>

    <div className="summary-box">
      <p>Used Margin</p>
      <h2>₹3,757.30</h2>
    </div>

    <div className="summary-box">
      <p>Available Cash</p>
      <h2>₹4,043.10</h2>
    </div>

  </div>

  <div className="details-card">

    <div className="fund-row">
      <span>Opening Balance</span>
      <span>₹4,043.10</span>
    </div>

    <div className="fund-row">
      <span>Pay In</span>
      <span>₹4,064.00</span>
    </div>

    <div className="fund-row">
      <span>SPAN</span>
      <span>₹0.00</span>
    </div>

    <div className="fund-row">
      <span>Delivery Margin</span>
      <span>₹0.00</span>
    </div>

    <div className="fund-row">
      <span>Exposure</span>
      <span>₹0.00</span>
    </div>

    <div className="fund-row">
      <span>Options Premium</span>
      <span>₹0.00</span>
    </div>

    <div className="fund-row">
      <span>Collateral (Liquid Funds)</span>
      <span>₹0.00</span>
    </div>

    <div className="fund-row">
      <span>Collateral (Equity)</span>
      <span>₹0.00</span>
    </div>

    <div className="fund-row total-row">
      <strong>Total Collateral</strong>
      <strong>₹0.00</strong>
    </div>

  </div>

</div>

        <div className="commodity-card">

          <h3>Commodity</h3>

          <div className="commodity-box">

            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Commodity"
            />

            <p>You don't have a commodity account.</p>

            <Link className="btn open-btn">
              Open Account
            </Link>

          </div>

        </div>

      </div>

      <div className="transaction-card">

        <h3>Recent Transactions</h3>

        <p>No transactions available.</p>

      </div>

    </div>
  );
};

export default Funds;