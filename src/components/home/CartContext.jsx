import React, { useState, useEffect } from "react";

const baseURL = process.env.REACT_APP_API_URL
  ? process.env.REACT_APP_API_URL.replace('/api', '/')
  : 'http://localhost:8000/';

// Utility functions for localStorage with expiration
const setCartWithExpiry = (userId, cartItems, expiryInHours = 2) => {
  try {
    if (!userId) {
      userId = 'guest';
    }
    const now = new Date();
    const expiryTime = now.getTime() + expiryInHours * 60 * 60 * 1000;
    const cartData = { items: cartItems, expiry: expiryTime };
    localStorage.setItem(`cart_${userId}`, JSON.stringify(cartData));
   
  } catch (err) {
    console.error("CartContext - Error saving cart to localStorage:", err);
  }
};

const getCartWithExpiry = (userId) => {
  try {
    if (!userId) {
      userId = 'guest';
    }
    const cartData = localStorage.getItem(`cart_${userId}`);
    if (!cartData) {
     
      return [];
    }

    const parsedData = JSON.parse(cartData);
    const now = new Date();

    if (now.getTime() > parsedData.expiry) {
     
      localStorage.removeItem(`cart_${userId}`);
      return [];
    }

    // Validate cart items
    const validItems = (parsedData.items || []).filter(
      (item) =>
        item &&
        item.id &&
        item.uniqueKey &&
        typeof item.quantity === 'number' &&
        item.quantity > 0
    );
   
    return validItems;
  } catch (error) {
    console.error(`CartContext - Error parsing cart for user ${userId}:`, error);
    localStorage.removeItem(`cart_${userId}`); // Clear invalid data
    return [];
  }
};

export const CartContext = (initialUserId = null) => {
  const [userId, setUserId] = useState(initialUserId);
  const [cartItems, setCartItems] = useState(getCartWithExpiry(initialUserId));

  // Log state changes for debugging
  useEffect(() => {
   
  }, [userId, cartItems]);

  // Update cart when userId changes
  useEffect(() => {
    try {
     
      const newCart = getCartWithExpiry(userId);
     
      setCartItems(newCart);
    } catch (err) {
      console.error("CartContext - Error loading cart on user change:", err);
      setCartItems([]);
    }
  }, [userId]);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
     
      setCartWithExpiry(userId, cartItems);
    } catch (err) {
      console.error("CartContext - Error saving cart on update:", err);
    }
  }, [cartItems, userId]);

  // Function to set user ID after login
  const setUser = (newUserId) => {
    try {
      if (newUserId !== userId) {
       
        setUserId(newUserId);
        if (newUserId) {
          const guestCart = getCartWithExpiry('guest');
         
          if (guestCart.length > 0) {
            const userCart = getCartWithExpiry(newUserId);
           
            const mergedCart = [...guestCart, ...userCart];
            // Remove duplicates based on uniqueKey
            const uniqueCart = Array.from(
              new Map(mergedCart.map((item) => [item.uniqueKey, item])).values()
            );
           
            setCartItems(uniqueCart);
            setCartWithExpiry(newUserId, uniqueCart);
            localStorage.removeItem('cart_guest');
           
          } else {
           
            setCartItems(getCartWithExpiry(newUserId));
          }
        } else {
         
          setCartItems(getCartWithExpiry('guest'));
        }
      } else {
       
      }
    } catch (err) {
      console.error("CartContext - Error in setUser:", err);
      throw err; // Re-throw to be caught in Login.jsx
    }
  };

  // Add item to cart
  const addToCart = (product, quantity, size, color) => {
    try {
      setCartItems((prevItems) => {
        const uniqueKey = `${product.id}-${size}-${color}`;
        const existingItem = prevItems.find(
          (item) => item.uniqueKey === uniqueKey
        );
        let updatedItems;
        if (existingItem) {
          updatedItems = prevItems.map((item) =>
            item.uniqueKey === uniqueKey
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          updatedItems = [
            ...prevItems,
            {
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.image?.image_url
                ? `${baseURL}${product.image.image_url}`
                : 'https://via.placeholder.com/300',
              quantity,
              size,
              color,
              uniqueKey,
            },
          ];
        }
       
        return updatedItems;
      });
    } catch (err) {
      console.error("CartContext - Error adding to cart:", err);
    }
  };

  // Remove item from cart
  const removeFromCart = (itemId, size, color) => {
    try {
      const uniqueKey = `${itemId}-${size}-${color}`;
      setCartItems((prevItems) => {
        const updatedItems = prevItems.filter((item) => item.uniqueKey !== uniqueKey);
       
        return updatedItems;
      });
    } catch (err) {
      console.error("CartContext - Error removing from cart:", err);
    }
  };

  // Decrease item quantity
  const decreaseQuantity = (itemId, size, color) => {
    try {
      const uniqueKey = `${itemId}-${size}-${color}`;
      setCartItems((prevItems) => {
        const existingItem = prevItems.find((item) => item.uniqueKey === uniqueKey);
        if (!existingItem) return prevItems;
        let updatedItems;
        if (existingItem.quantity <= 1) {
          updatedItems = prevItems.filter((item) => item.uniqueKey !== uniqueKey);
        } else {
          updatedItems = prevItems.map((item) =>
            item.uniqueKey === uniqueKey
              ? { ...item, quantity: item.quantity - 1 }
              : item
          );
        }
       
        return updatedItems;
      });
    } catch (err) {
      console.error("CartContext - Error decreasing quantity:", err);
    }
  };

  // Increase item quantity
  const increaseQuantity = (itemId, size, color) => {
    try {
      const uniqueKey = `${itemId}-${size}-${color}`;
      setCartItems((prevItems) => {
        const existingItem = prevItems.find((item) => item.uniqueKey === uniqueKey);
        if (!existingItem) return prevItems;
        const updatedItems = prevItems.map((item) =>
          item.uniqueKey === uniqueKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
       
        return updatedItems;
      });
    } catch (err) {
      console.error("CartContext - Error increasing quantity:", err);
    }
  };

  // Clear cart
  const clearCart = () => {
    try {
     
      setCartItems([]);
      if (userId) {
        localStorage.removeItem(`cart_${userId}`);
       
      }
      localStorage.removeItem('cart_guest');
     
    } catch (err) {
      console.error("CartContext - Error clearing cart:", err);
      // Clear all cart_* keys on error
      Object.keys(localStorage)
        .filter((key) => key.startsWith('cart_'))
        .forEach((key) => localStorage.removeItem(key));
     
      throw err; // Re-throw to be caught in Login.jsx
    }
  };

  // Calculate total price
  const totalPrice = cartItems
    .reduce((total, item) => {
      const price = parseFloat(item.price) || 0;
      return total + price * item.quantity;
    }, 0)
    .toFixed(1);

  return {
    cartItems,
    addToCart,
    removeFromCart,
    decreaseQuantity,
    increaseQuantity,
    clearCart,
    setUser,
    totalPrice,
  };
};