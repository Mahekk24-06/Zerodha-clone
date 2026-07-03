import React from "react";
import TeamMember from "./TeamMember";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center ">People</h1>
      </div>

      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src="media/images/nithinKamath.jpg"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-5">Nithin Kamath</h4>
          <h6>Founder, CEO</h6>
        </div>
        <div className="col-6 p-3">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on <a href="" style={{ textDecoration: "none" }}>Homepage</a> / <a href="" style={{ textDecoration: "none" }}>TradingQnA</a> /{" "}
            <a href="" style={{ textDecoration: "none" }}>Twitter</a>
          </p>
        </div>

<TeamMember
    image="Media/Images/Nikhil.jpg"
    name="Nikhil Kamath"
    role="Co-founder & CFO"
    bio="Nikhil heads financial planning at Zerodha and enjoys reading and chess."
/>

<TeamMember
    image="Media/Images/kailash.jpg"
    name="Dr. Kailash Nadh"
    role="CTO"
    bio="Kailash leads technology at Zerodha and has a PhD in Artificial Intelligence."
/>

<TeamMember
    image="Media/Images/Venu.jpg"
    name="Venu Madhav"
    role="COO"
    bio="Venu is the backbone of Zerodha taking care of operations and ensuring that we are compliant to rules and regulations. He has over a dozen certifications in financial markets and is also proficient in technical analysis. Workouts, cycling, and adventuring is what he does outside of Zerodha."
/>

<TeamMember
    image="Media/Images/Seema.jpg"
    name="Seema Patil"
    role="Director"
    bio="Seema who has lead the quality team since the beginning of Zerodha, is now a director. She is an extremely disciplined fitness enthusiast."
/>

<TeamMember
    image="Media/Images/Karthik.jpg"
    name="Karthik Rangappa"
    role="Chief of Education"
    bio="Karthik leads the education initiatives at Zerodha and is passionate about making financial literacy accessible to everyone."
/>

<TeamMember
    image="Media/Images/Austin.jpg"
    name="Austin Prakesh"
    role="Director Strategy"
    bio="Austin leads the strategy initiatives at Zerodha and brings a wealth of experience in financial markets."
/>
      </div>
    </div>
  );
}

export default Team;