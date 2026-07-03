import React, { useState } from "react";

function TeamMember({ image, name, designation, bio }) {
  const [showBio, setShowBio] = useState(false);

  return (
    <div className="col-lg-4 col-md-6 col-sm-12 text-center mb-5">

      <img
        src={image}
        alt={name}
        className="rounded-circle"
        style={{
          width: "230px",
          height: "230px",
          objectFit: "cover",
        }}
      />

      <h3 className="mt-4">{name}</h3>

      <p className="text-muted">{designation}</p>

      <button
        className="btn btn-link text-decoration-none text-dark p-0"
        onClick={() => setShowBio(!showBio)}
      >
        Bio {showBio ? (
          <i className="fa fa-angle-up"></i>
        ) : (
          <i className="fa fa-angle-down"></i>
        )}
      </button>

      {showBio && (
        <p
          className="mx-auto mt-3 text-start"
          style={{
            width: "85%",
            lineHeight: "1.8",
            color: "#555",
            fontSize: "15px",
          }}
        >
          {bio}
        </p>
      )}

    </div>
  );
}

export default TeamMember;