import React from "react";

export const Heading = ({ title }) => {
  return (
    <h2
      className="heading"
      data-aos="zoom-in-down"
      style={{
        color: "black", // Set title color to black
        fontSize: "38px", // Increased font size
        fontWeight: "bold", // Make it bold for better visibility
      }}
    >
      {title}
    </h2>
  );
};
