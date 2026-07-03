import React from "react";

function Brokerage() {
  return (
    <div className="container">
      <div className="row mt-5 border-top justify-content-center">

        <div
          className="col-lg-8 col-md-10"
          style={{
            background: "#fff",
            padding: "40px",
            marginTop: "40px",
            marginBottom: "40px",
            borderRadius: "12px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h3
            style={{
              color: "#387ed1",
              textAlign: "center",
              marginBottom: "30px",
              fontWeight: "600",
            }}
          >
            Brokerage Calculator
          </h3>

          <ul
            style={{
              fontSize: "15px",
              lineHeight: "2",
              color: "#555",
              paddingLeft: "22px",
              margin: 0,
            }}
          >
            <li style={{ marginBottom: "14px" }}>
              Call & Trade and RMS auto square-off:
              Additional charges of ₹50 + GST per order.
            </li>

            <li style={{ marginBottom: "14px" }}>
              Digital contract notes will be sent via e-mail.
            </li>

            <li style={{ marginBottom: "14px" }}>
              Physical copies of contract notes, if required,
              shall be charged ₹20 per contract note.
              Courier charges apply.
            </li>

            <li style={{ marginBottom: "14px" }}>
              For NRI account (Non-PIS), 0.5% or ₹100 per
              executed order for equity (whichever is lower).
            </li>

            <li style={{ marginBottom: "14px" }}>
              For NRI account (PIS), 0.5% or ₹200 per
              executed order for equity (whichever is lower).
            </li>

            <li>
              If the account is in debit balance, any order
              placed will be charged ₹40 per executed order
              instead of ₹20 per executed order.
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default Brokerage;