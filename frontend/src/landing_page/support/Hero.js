import React from "react";

function Hero() {
  return (
    <section
      className="container-fluid py-5"
      style={{ background: "#f8f9fa" }}
    >
      <div className="container">

        {/* Top Row */}
        <div className="d-flex justify-content-between align-items-center mb-4">

          <h1
            style={{
              fontWeight: "600",
              color: "#424242"
            }}
          >
            Support Portal
          </h1>

          <button className="btn btn-primary px-4">
            My tickets
          </button>

        </div>

        {/* Search */}

        <input
          type="text"
          className="form-control form-control-lg"
          placeholder="   Eg: How do I open my account, How do I activate F&O..."
          style={{
            height: "58px"
          }}
        />

      </div>
    </section>
  );
}

export default Hero;