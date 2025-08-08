import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Hero } from "../home/Hero";
import { Shops } from "../pages/Shops";
import { Submenu } from "../pages/Submenu";
import { RelatedProducts } from "../pages/RelatedProducts";
import { Footer } from "../pages/Footer";
import { CartContext } from "../home/CartContext.jsx";

export const ShopDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);

  // Initialize CartContext
  const {
    cartItems,
    addToCart,
    removeFromCart,
    decreaseQuantity,
    increaseQuantity,
    setUser,
  } = CartContext();

  // Set user ID from localStorage on mount
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      try {
        const parsedUser = JSON.parse(user);
        setUser(parsedUser.id);
      } catch (err) {
        console.error("Error parsing user from localStorage:", err);
      }
    }
  }, [setUser]);

  // Fetch product details
  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/products/${id}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
        setError("Failed to fetch product details.");
      });
  }, [id]);

  if (error) return <div>{error}</div>;
  if (!product) return <div>Loading...</div>;

  return (
    <>
      <Hero
        cartItems={cartItems}
        removeFromCart={removeFromCart}
        decreaseQuantity={decreaseQuantity}
        increaseQuantity={increaseQuantity}
      />
      <Shops product={product.product} addToCart={addToCart} />
      <Submenu product={product} />
      <RelatedProducts relatedProducts={product.related_products} />
      <Footer />
    </>
  );
};