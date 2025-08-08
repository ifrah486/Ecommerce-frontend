import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FaStar,
  FaHeart,
  FaFacebook,
  FaTwitter,
  FaPinterest,
} from "react-icons/fa";

const baseURL = process.env.REACT_APP_API_URL
  ? process.env.REACT_APP_API_URL.replace('/api', '/')
  : 'http://localhost:8000/';

export const Shops = ({ product: propProduct, addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = propProduct || { id };

  const defaultImage = product?.image?.image_url
    ? `${baseURL}${product.image.image_url}`
    : "https://via.placeholder.com/300";
  const defaultSizes = product?.sizes || ["Large", "Medium", "Small"];
  const defaultColors =
    product?.colors || ["#e84c3d", "#8dd244", "blue", "#50b1f9"];

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(defaultImage);
  const [selectedSize, setSelectedSize] = useState(defaultSizes[0]);
  const [selectedColor, setSelectedColor] = useState(defaultColors[0]);

  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => quantity > 1 && setQuantity((prev) => prev - 1);

  const handleAddToCart = () => {
    // Check if user is authenticated
    const token = localStorage.getItem("token");
    if (token) {
      // User is logged in, add to cart directly
      if (addToCart && product) {
        addToCart(product, quantity, selectedSize, selectedColor);
        setQuantity(1);
      }
    } else {
      // User is not logged in, redirect to login with cart details
      const cartDetails = {
        product, // Include full product object
        quantity,
        selectedSize,
        selectedColor,
      };
      navigate(
        `/login?returnUrl=${encodeURIComponent(
          window.location.pathname
        )}&cartDetails=${encodeURIComponent(JSON.stringify(cartDetails))}`
      );
    }
  };

  if (!product) return <div>Product not found</div>;

  return (
    <section className="product-detail-container">
      {/* LEFT SIDE - IMAGES */}
      <div className="product-images">
        <img
          src={`${baseURL}${product?.image?.image_url}`}
          alt={product?.name || "Product"}
          className="main-image"
        />
        <div className="thumbnail-images">
          <img
            src={`${baseURL}${product?.image?.image_url}`}
            alt="Product Thumbnail"
            className="thumbnail"
            onClick={() => setSelectedImage(defaultImage)}
          />
        </div>
      </div>

      {/* RIGHT SIDE - PRODUCT DETAILS */}
      <div className="product-details">
        <p>{product?.category?.name || "CATEGORY"}</p>
        <h2 className="product-title">{product?.name || "Product Name"}</h2>

        <div className="product-rating">
          {Array.from({ length: Math.round(product?.rating || 5) }).map(
            (_, i) => (
              <FaStar style={{ fill: "#FFD700" }} key={i} />
            )
          )}{" "}
          (
          {product?.reviewsCount !== undefined ? product.reviewsCount : 0}{" "}
          Review{(product?.reviewsCount || 0) === 1 ? "" : "s"})
        </div>

        <div className="product-price">
        <span>Price: ${Number(product?.price || 0).toFixed(2)}</span>
        <span className="in-stock">
          - {product?.stock_quantity === 0 ? 'OUT Of Stock' : 'IN Stock'}
        </span>
      </div>


        <p className="product-description">
          {product?.description || "No description available for this product."}
        </p>

        {/* PRODUCT OPTIONS */}
        <span>Dimension:</span>
        <div className="product-size">
          {defaultSizes.map((size) => (
            <button
              key={size}
              className={selectedSize === size ? "selected" : ""}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>

        <span>Color:</span>
        <div style={{ display: "flex", gap: "10px" }}>
          {defaultColors.map((color) => (
            <div
              key={color}
              style={{
                width: "32px",
                height: "32px",
                backgroundColor: color,
                border:
                  selectedColor === color
                    ? "2px solid black"
                    : "2px solid transparent",
                borderRadius: "4px",
                padding: "2px",
                cursor: "pointer",
              }}
              onClick={() => setSelectedColor(color)}
            ></div>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {/* Quantity Box */}
          <div
            style={{
              display: "flex",
              border: "1px solid #d1d5db",
              borderRadius: "4px",
              width: "120px",
              height: "36px",
              overflow: "hidden",
              backgroundColor: "white",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              marginTop: "25px",
            }}
          >
            <button
              style={{
                width: "36px",
                height: "100%",
                border: "none",
                backgroundColor: "transparent",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "#374151",
                padding: 0,
                margin: 0,
              }}
              onClick={decrement}
            >
              −
            </button>
            <div
              style={{
                flex: 1,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                borderLeft: "1px solid #d1d5db",
                borderRight: "1px solid #d1d5db",
                fontSize: "14px",
                fontWeight: "500",
                color: "#111827",
                backgroundColor: "white",
              }}
            >
              {quantity}
            </div>
            <button
              style={{
                width: "36px",
                height: "100%",
                border: "none",
                backgroundColor: "transparent",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "#374151",
                padding: 0,
                margin: 0,
              }}
              onClick={increment}
            >
              +
            </button>
          </div>

          {/* Wishlist Button */}
          <button
            style={{
              border: "1px solid #ccc",
              background: "transparent",
              padding: "9px 10px",
              marginLeft: "20px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              color: "black",
            }}
          >
            <FaHeart style={{ color: "#000" }} /> Add to Wishlist
          </button>

          <button
            style={{
              background: "#000",
              color: "#fff",
              padding: "9px 15px",
              marginLeft: "20px",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
            }}
            onClick={handleAddToCart}
            disabled={product?.stock_quantity === 0}
          >
            Add to Cart +
          </button>
        </div>

        {/* META DETAILS */}
        <div className="product-meta">
          <p>{product?.category?.name || "CATEGORY"}</p>
          <p>Categories: Hand Sanitizer, Knit, Covid - 19</p>
          <p>SKU: #21546</p>
        </div>

        {/* SOCIAL MEDIA */}
        <div className="social-share">
          <span>Share Now:</span>
          <FaFacebook /> <FaTwitter /> <FaPinterest />
        </div>
      </div>
    </section>
  );
};