import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { Shop } from "../pages/Shop"
import { Blog } from "../pages/Blog"
import { Contact } from "../pages/Contact"
import { Counter } from "../pages/Counter"
import { Portfolio } from "../pages/Portfolio"
import { Services } from "../pages/Services"
import { Submenu } from "../pages/Submenu"
import { Testimonials } from "../pages/Testimonials"
import { Ratings } from "../pages/Ratings"
import { Testimonial } from "../pages/Testimonial"
import { Footer } from "../pages/Footer";
import { CartContext } from "../home/CartContext.jsx";


import { Hero } from "./Hero"


export const Home = () => {
   const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [error, setError] = useState(null);
    const {
      cartItems,
      addToCart,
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
        <Hero
              cartItems={cartItems}
              removeFromCart={removeFromCart}
              decreaseQuantity={decreaseQuantity}
              increaseQuantity={increaseQuantity}
            />
      <Shop />
      <Footer />

      {/* <Services />
      <Testimonials />
      <Testimonial />
      <Ratings /> */}

      {/* <Counter />
      <Portfolio />
      <Blog />
      <Contact /> */}
    </>
  )
}
