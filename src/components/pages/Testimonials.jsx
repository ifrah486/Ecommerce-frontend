import React, { useState } from "react";
import { Heading } from "../common/Heading";
import { categories, products } from "../data/dummydata";
import bg from "../data/images/about.png";
import thankyou_section_gradient from "../data/images/thankyou_section_gradient.png";


import categoriesImg from "../data/images/products.png";

export const Testimonials = () => {
  const [activeCategory, setActiveCategory] = useState("Best Selling");

  const menuItems = ["All", "Products", "Best Selling", "New Arrivals", "Featured"];

  const filteredProducts = products.filter(
    (product) => activeCategory === "All" || product.category === activeCategory
  );

  return (
    <>
      <section
        className="about"
        style={{ display: "flex", width: "100%", height: "119vh", backgroundColor: "white" }}
      >


        <div
          className="right-section"
          style={{
            width: "80%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            paddingLeft: "5%",
            position: "relative",
          }}
        >
          <div
            className="categories-image-container"
            style={{
              marginTop: "41px",
              position: "relative",
              width: "60%",
              marginLeft: "398px",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                padding: "5px 30px",
                borderRadius: "8px",
                whiteSpace: "nowrap",
              }}
            >
              <Heading title="POPULAR" />
            </div>

            <img
              src={categoriesImg}
              alt="Categories"
              style={{ width: "100%", height: "auto", objectFit: "contain" }}
            />
          </div>

          {/* Menu Navigation */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              marginTop: "20px",
              marginLeft: "326px",
              fontSize: "16px",
            }}
          >
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => setActiveCategory(item)}
                style={{
                  backgroundColor: "transparent",
                  border: "none",
                  fontWeight: activeCategory === item ? "bold" : "normal",
                  textDecoration: activeCategory === item ? "underline" : "none",
                  color: "#000",
                  cursor: "pointer",
                }}
              >
               {item} {item === "Products" ? "⌄" : ""}
              </button>
            ))}
          </div>

          {/* Product Listings */}
          <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
    marginTop: "20px",
    marginLeft: "250px",
  }}
>
  {filteredProducts.map((product, index) => (
    <div key={index} style={{ textAlign: "center" }}>
      {/* Product Card (Image Only) */}
      <div
        style={{
          backgroundColor: "#fff",
          padding: "66px",
          borderRadius: "10px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          textAlign: "center",
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{ width: "100px", height: "100px" }}
        />
      </div>

      {/* Star Ratings Below the Card */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "10px",
          color: "#f4a623", // Gold color for stars
          fontSize: "16px",
        }}
      >
        {"★★★★★"} {/* Replace with dynamic stars if needed */}
      </div>

      {/* Product Name and Price Below Stars */}

      <p style={{ color: "#777", fontSize: "14px" }}>
        <strong style={{ color: "#000" }}>${product.price}</strong>
        <del style={{ color: "#bbb" }}>${product.oldPrice}</del> 
      </p>
    </div>
  ))}
</div>

        </div>
        <div
          className="left-section"
          style={{
            width: "20%",
            height: "100%",
            backgroundImage: `url(${thankyou_section_gradient})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        ></div>
      </section>
      
    </>
  );
};
