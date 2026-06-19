import React from "react";
import "./Profile.css";

const avatar =
  "https://cdn.pixabay.com/photo/2023/06/10/05/07/mario-8053171_1280.png";

const name = "Mario";
const date = new Date(2026, 6, 19);

const subStyle = {
  marginTop: "-10%",
  textAlign: "center",
  color: "white",
  zIndex: "10",
};

export default function Profile() {
  const currentMonth =
    date.getMonth() < 10 ? "0" + date.getMonth() : date.getMonth();

  return (
    <section className="section-container">
      <img src={avatar} className="profile-img" alt="profile" />

      <h2 style={subStyle} className="special">
        {name}
      </h2>
      <hr />
      <h2>
        {date.getDate()} / {currentMonth} / {date.getFullYear()}
      </h2>
    </section>
  );
}
