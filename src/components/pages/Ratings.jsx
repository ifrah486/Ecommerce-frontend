import React, { useState } from "react";
import { Heading } from "../common/Heading";
import { categories, products } from "../data/dummydata";
import bg from "../data/images/about.png";
import FooterImg from "../data/images/SNS Freighters footer image.png";

import thankyou_section_gradient from "../data/images/thankyou_section_gradient.png";

import categoriesImg from "../data/images/Testimonials.png";
import test1 from "../data/images/test1.png";
import test2 from "../data/images/test2.png";
import test3 from "../data/images/test3.png";



export const Ratings = () => {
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
          height: "119vh",
          backgroundColor: "white",
        }}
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
              <Heading title="TESTIMONIALS" />
            </div>

            <img
              src={categoriesImg}
              alt="Categories"
              style={{ width: "111%", height: "112px", objectFit: "contain" }}
            />
          </div>

          {/* Menu Navigation */}
                 {/* Testimonial Cards */}
                 <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "20px",
              marginTop: "40px",
              overflow: "hidden",
              marginLeft: "336px",

            }}
          >
            {/* Testimonial 1 */}
            <div
              style={{
                width: "300px",
                padding: "20px",
                border: "1px solid grey",
                borderRadius: "10px",
                backgroundColor: "#fff",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                textAlign: "center",
              }}
            >
              <p style={{ fontWeight: "bold", fontSize: "18px" }}>Stellar Quality</p>
              <p>
                It feels better than the one I matched in the optical store. The price is
                also favorable. Very satisfied!
              </p>
              <div style={{ marginTop: "10px", fontSize: "16px", color: "#f4a623" }}>★★★★★</div>
              <div style={{ marginTop: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img
                 src={test1}

                  alt="Reviewer"
                  style={{ width: "40px", height: "40px", borderRadius: "50%", marginRight: "10px" }}
                />
                <span>-- Chenchen</span>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div
              style={{
                width: "300px",
                padding: "20px",
                borderRadius: "10px",
                backgroundColor: "#3A4895",
                color: "#fff",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                textAlign: "center",
              }}
            >
              <p style={{ fontWeight: "bold", fontSize: "18px" }}>Price is Favorable</p>
              <p>
                It feels better than the one I matched in the optical store. The price is
                also favorable. Very satisfied!
              </p>
              <div style={{ marginTop: "10px", fontSize: "16px", color: "#f4a623" }}>★★★★★</div>
              <div style={{ marginTop: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img
                    src={test2}

                  alt="Reviewer"
                  style={{ width: "40px", height: "40px", borderRadius: "50%", marginRight: "10px" }}
                />
                <span>-- Dawn</span>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div
              style={{
                width: "300px",
                padding: "20px",
                borderRadius: "10px",
                backgroundColor: "#fff",
                border: "1px solid grey",

                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                textAlign: "center",
              }}
            >
              <p style={{ fontWeight: "bold", fontSize: "18px" }}>Reliable Excellence</p>
              <p>
                It feels better than the one I matched in the optical store. The price is
                also favorable. Very satisfied!
              </p>
              <div style={{ marginTop: "10px", fontSize: "16px", color: "#f4a623" }}>★★★★★</div>
              <div style={{ marginTop: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img
                 src={test3}

                  alt="Reviewer"
                  style={{ width: "40px", height: "40px", borderRadius: "50%", marginRight: "10px" }}
                />
                <span>-- Fangwang</span>
              </div>
            </div>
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
      <footer className="footer">
        <div className="footer-image">
          <img src={FooterImg} alt="Footer Background" />
        </div>
        <div className="footer-container">
          <div className="footer-column">
            <h3>Categories</h3>
            <ul>
              <li>Industrial Bearings</li>
              <li>Automotive Bearings</li>
              <li>Tools</li>
              <li>Others</li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul>
              <li>Shipping & Returns</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Company</h3>
            <ul>
              <li>Home</li>
              <li>About Us</li>
              <li>Products</li>
              <li>Contact Us</li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Contact</h3>
            <p>
              <strong>Phone:</strong> (000) 222-3333
            </p>
            <p>
              <strong>Email:</strong> info@youremail.com
            </p>
            <p>
              <strong>Location:</strong> Box 656, Charlestown, Nevis, West
              Indies, Caribbean
            </p>
          </div>
        </div>
      </footer>

      <div class="footer-bottom">
        <p>Copyright © 2024 All Rights Reserved</p>
        <div class="social-media">
          <span>Social Media:</span>
          <i class="fab fa-facebook-f"></i>
          <i class="fab fa-instagram"></i>
          <i class="fab fa-x-twitter"></i>
          <i class="fab fa-youtube"></i>
        </div>
      </div>
    </>
  );
};
