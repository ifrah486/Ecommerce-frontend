import React, { useState } from "react";
import { Heading } from "../common/Heading";
import { categories, products } from "../data/dummydata";
import bg from "../data/images/about.png";
import thankyou_section_gradient from "../data/images/thankyou_section_gradient.png";
import image from "../data/images/our sale section - image3.png";
import image3 from "../data/images/our sale section image3.png";
import categoriesImg from "../data/images/Our Sale.png";
import FooterImg from "../data/images/SNS Freighters footer image.png";

import bgSale from "../data/images/our sale-sectoin bg image.png";



export const Testimonial = () => {
  const [activeCategory, setActiveCategory] = useState("Best Selling");

  const filteredProducts = products.filter(
    (product) => activeCategory === "All" || product.category === activeCategory
  );

  return (
    <>
      <section
        className="about"
        style={{
          display: "flex",
          width: "100%",
          height: "85vh",
          backgroundColor: "white",
        }}
      >
        <div
          className="left-section"
          style={{
            width: "20%",
            height: "100%",
            backgroundImage: `url(${bg})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        ></div>

        {/* Right Section */}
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
          {/* Categories Image Section */}
          <div
            className="categories-image-container"
            style={{
              marginTop: "41px",
              position: "relative",
              width: "60%",
              marginLeft: "238px",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "53%",
                left: "45%",
                transform: "translate(-50%, -50%)",
                padding: "5px 30px",
                borderRadius: "8px",
                whiteSpace: "nowrap",
              }}
            >
              <Heading title="SALE" />
            </div>

            <img
              src={categoriesImg}
              alt="Categories"
              style={{ width: "105%", height: "auto", objectFit: "contain" }}
            />
          </div>

          {/* Product Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "20px",
              marginTop: "20px",
              marginLeft: "145px",

            }}
          >
            {/* Product Card 1 - Without Background */}
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  backgroundImage: `url(${image})`, // ✅ Apply background image correctly
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  padding: "66px",
                  borderRadius: "10px",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                  textAlign: "center",
                  width: "200px",
                  height: "250px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <img
                  src={image} // ✅ Product Image
                  alt="Product"
                  style={{
                    width: "100px",
                    height: "100px",
                    position: "relative",
                    zIndex: "2",
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: "10px",
                  color: "#f4a623",
                  fontSize: "16px",
                }}
              >
                ⭐⭐⭐⭐⭐
              </div>

              <p style={{ color: "#777", fontSize: "14px" }}>
                <strong style={{ color: "#000" }}>Product Name</strong>
                <br />
                <del style={{ color: "#bbb" }}>$199</del>{" "}
                <span style={{ color: "red" }}>$149</span>
              </p>
            </div>

            {/* Product Card 2 - With Background */}
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  backgroundImage: `url(${image})`, // ✅ Apply background image correctly
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  padding: "66px",
                  borderRadius: "10px",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                  textAlign: "center",
                  width: "285px",
                  marginTop: "20px",
                  display: "none",
                  height: "320px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <img
                  src={image3} // ✅ Product Image
                  alt="Product"
                  style={{
                    width: "285px",
                    height: "266px",
                    position: "relative",
                    zIndex: "2",
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: "10px",
                  color: "#f4a623",
                  fontSize: "16px",
                }}
              >
                ⭐⭐⭐⭐⭐
              </div>

              <p style={{ color: "#777", fontSize: "14px" }}>
                <strong style={{ color: "#000" }}>Product Name</strong>
                <br />
                <del style={{ color: "#bbb" }}>$199</del>{" "}
                <span style={{ color: "red" }}>$149</span>
              </p>
            </div>
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  backgroundImage: `url(${image})`, // ✅ Apply background image correctly
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  padding: "66px",
                  borderRadius: "10px",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                  textAlign: "center",
                  width: "285px",
                  marginTop: "20px",
                  display: "none",
                  height: "320px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <img
                  src={image} // ✅ Product Image
                  alt="Product"
                  style={{
                    width: "285px",
                    height: "320px",
                    position: "relative",
                    zIndex: "2",
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: "10px",
                  color: "#f4a623",
                  fontSize: "16px",
                }}
              >
                ⭐⭐⭐⭐⭐
              </div>

              <p style={{ color: "#777", fontSize: "14px" }}>
                <strong style={{ color: "#000" }}>Product Name</strong>
                <br />
                <del style={{ color: "#bbb" }}>$199</del>{" "}
                <span style={{ color: "red" }}>$149</span>
              </p>
            </div>
          </div>
        </div>

        {/* Background Image at the Bottom */}
        <div
          style={{
            width: "38%",
            height: "440px",
            marginTop: "100px",
            backgroundImage: `url(${bgSale})`, // ✅ Fix applied here
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        ></div>
        
      </section>
  


    </>
  );
};
