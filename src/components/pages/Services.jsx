import React from "react";
import bgImage from "../data/images/Bg2.png"; // Ensure correct path

export const Services = () => {
  return (
    <section
      className="services relative bg-cover bg-center py-16 px-8"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover", 
        backgroundColor: "white",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        height: "60vh", 
        color: "black", 
      }}
    >
      <div className="container mx-auto flex items-center h-full">
        <div className="text-left max-w-lg" style={{ marginLeft: "400px",width:"34%" }}>
          <h2 className="font-bold mb-4" style={{ fontSize: '2.1rem' }}> <b>
            BEST QUALITY PRODUCTS AT AFFORDABLE PRICES
            </b>
          </h2>
          <p className="text-lg text-grey mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
          <button className="primaryBt">EXPLORE PRODUCTS</button>
        </div>
      </div>
    </section>
  );
};
