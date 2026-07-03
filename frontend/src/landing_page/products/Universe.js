import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-5">
          <img src="Media/Images/zerodhaFundhouse.png" style={{width:"70%"}}/>
          <p className="text-muted text-center mt-4 w-75 mx-auto">
            Our asset management Venture that is creating simple and transparent index funds to help you save for your goals</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="Media/Images/smallcaseLogo.png" style={{width:"50%"}}/>
          <p className="text-muted text-center mt-4 w-75 mx-auto">
            Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="Media/Images/sensibullLogo.svg" style={{width:"50%"}}/>
          <p className="text-muted text-center mt-4 w-75 mx-auto">
            Systematic trading platform that allows you to create and backtest strategies without coding.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="Media/Images/streakLogo.png" style={{width:"50%"}}/>
          <p className="text-muted text-center mt-4 w-75 mx-auto">
            Thematic investment platform that helps you invest in diverified basket of stocks and ETFs.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="Media/Images/tijori.svg" style={{width:"50%"}}/>
          <p className="text-muted text-center mt-4 w-75 mx-auto">
            Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="Media/Images/dittoLogo.png" style={{width:"50%"}}/>
          <p className="text-muted text-center mt-4 w-75 mx-auto">
            Personalized advice on life and health. No spam and mis-selling.
          </p>
        </div>
        <button
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Universe;