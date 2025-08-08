import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import Footer from "../common/Footer";
import { Home } from "../home/Home";
import { Shop } from "./Shop";
import { Login } from "./login";
import { Register } from "./Register";
import { Blog } from "./Blog";
import { Contact } from "./Contact";
import { Portfolio } from "./Portfolio";
import { Services } from "./Services";
import { ShopDetail } from "./ShopDetail";
import { CheckoutDetail } from "./CheckoutDetail";
import { Checkout } from "./Checkout";
import { Testimonials } from "./Testimonials";
import { Testimonial } from "./Testimonial";

export const Pages = ({
  cartItems,
  totalPrice,
  addToCart,
  removeFromCart,
  decreaseQuantity,
  increaseQuantity,
  setCartItems,
  clearCart,
  setUser,
}) => {
  useEffect(() => {
  }, [totalPrice]);
  <ToastContainer />
  // Debug props


  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <Home
             
              addToCart={addToCart}
             
            />
          }
        />
        <Route
          path="/shop-detail/:id"
          element={<ShopDetail addToCart={addToCart} />}
        />
        <Route
          path="/login"
          element={<Login addToCart={addToCart} setUser={setUser} clearCart={clearCart} />}
        />
        <Route path="/register" element={<Register />} />
        <Route
          path="/shop"
          element={
            <Shop
              cartItems={cartItems}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              decreaseQuantity={decreaseQuantity}
              increaseQuantity={increaseQuantity}
              setCartItems={setCartItems}
            />
          }
        />
        <Route path="/services" element={<Services />} />
        <Route
          path="/checkout"
          element={
            <CheckoutDetail
            cartItems={cartItems}
            totalPrice={totalPrice}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
            decreaseQuantity={decreaseQuantity}
            increaseQuantity={increaseQuantity}
            clearCart={clearCart}
          />
          }
        />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/testimonial" element={<Testimonial />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
};