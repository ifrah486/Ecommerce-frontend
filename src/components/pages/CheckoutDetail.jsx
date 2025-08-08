import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { Header } from "../home/Header";
import { Footer } from "../pages/Footer";
import { Checkout } from "./Checkout";
import { CartContext } from "../home/CartContext.jsx";

export const CheckoutDetail = ({}) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);

  const {
    cartItems,
    addToCart,
    clearCart,
    removeFromCart,
    decreaseQuantity,
    increaseQuantity,
    setUser,
  } = CartContext();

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

  return (
    <>
      <Header
        cartItems={cartItems}
        removeFromCart={removeFromCart}
        decreaseQuantity={decreaseQuantity}
      />
      <Checkout
        cartItems={cartItems}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        decreaseQuantity={decreaseQuantity}
        increaseQuantity={increaseQuantity}
        clearCart={clearCart}
      />
      <Footer />
    </>
  );
};
