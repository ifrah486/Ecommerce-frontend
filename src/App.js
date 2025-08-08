import "./App.css";
import { Pages } from "./components/pages/Pages";
import { ToastContainer } from 'react-toastify';
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import ErrorBoundary from "./components/pages/ErrorBoundary";
import { CartContext } from "./components/home/CartContext";

function App() {
  const cart = CartContext(); // Single instance for the app
  
  const {
    cartItems,
    addToCart,
    removeFromCart,
    decreaseQuantity,
    increaseQuantity,
    clearCart,
    setUser,
  } = CartContext();

  useEffect(() => {
    AOS.init();
    AOS.refresh();

    // Set user ID on app load if authenticated
    const user = localStorage.getItem("user");
    if (user) {
      try {
        const parsedUser = JSON.parse(user);
        setUser(parsedUser.id);
      } catch (err) {
        console.error("App - Error parsing user from localStorage:", err);
      }
    }
  }, [setUser]);

  // Calculate total price
  const totalPrice = cartItems
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(1);

    return (
      <>
        <ErrorBoundary>
          <Pages
            cartItems={cart.cartItems}
            totalPrice={cart.totalPrice}
            addToCart={cart.addToCart}
            removeFromCart={cart.removeFromCart}
            decreaseQuantity={cart.decreaseQuantity}
            increaseQuantity={cart.increaseQuantity}
            clearCart={cart.clearCart}
            setUser={cart.setUser}
          />
        </ErrorBoundary>
    
        <ToastContainer
 
/>


      </>
    );
    
}

export default App;