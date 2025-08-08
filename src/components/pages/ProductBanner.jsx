import React from "react";

// Heading Component
export const Heading = ({ title }) => {
  return (
    <h2
      className="heading"
      data-aos="zoom-in-down"
      style={{
        color: "black",
        fontSize: "38px",
        fontWeight: "bold",
        textAlign: "center",
      }}
    >
      {title}
    </h2>
  );
};

// ✅ Corrected Function Name
const ProductBanner = () => {
  return (
    <section
      className="product-banner"
      style={{
        backgroundImage: `url('/your-background-image.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "50px 5%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
      }}
    >
      <div style={{ flex: 1, textAlign: "left", minWidth: "250px" }}>
        <img
          src="/your-left-image.png"
          alt="Car Engine"
          style={{ maxWidth: "100%", height: "auto" }}
        />
      </div>

      {/* Center Text */}
      <div
        style={{
          flex: 2,
          textAlign: "center",
          maxWidth: "500px",
          minWidth: "300px",
          margin: "0 auto",
        }}
      >
        <Heading title="BEST QUALITY PRODUCTS AT AFFORDABLE PRICES" />
        <p style={{ color: "#555", marginTop: "10px" }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sit odio
          euismod lectus hendrerit dolor magna aliquet.
        </p>
        <button
          style={{
            padding: "12px 20px",
            fontSize: "16px",
            backgroundColor: "#4f569b",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginTop: "15px",
          }}
        >
          EXPLORE PRODUCTS
        </button>
      </div>

      {/* Right Image */}
      <div style={{ flex: 1, textAlign: "right", minWidth: "250px" }}>
        <img
          src="/your-right-image.png"
          alt="Automotive Parts"
          style={{ maxWidth: "100%", height: "auto" }}
        />
      </div>
    </section>
  );
};

export default ProductBanner;
