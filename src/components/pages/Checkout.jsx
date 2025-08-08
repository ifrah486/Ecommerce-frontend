import React, { useState, useEffect } from "react";
import { toast } from 'react-toastify';

import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  IconButton,
} from "@mui/material";
import { Close as CloseIcon } from "@mui/icons-material";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

const API_URL = process.env.REACT_APP_API_URL?.replace(/\/+$/, "") || "http://127.0.0.1:8000";

export const Checkout = ({ cartItems = [], removeFromCart, decreaseQuantity, increaseQuantity, clearCart }) => {
  const totalPrice = cartItems.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  return (
    <Elements stripe={stripePromise}>
      <CheckoutContent
        cartItems={cartItems}
        totalPrice={totalPrice}
        removeFromCart={removeFromCart}
        decreaseQuantity={decreaseQuantity}
        increaseQuantity={increaseQuantity}
        clearCart={clearCart}
      />
    </Elements>
  );
};

const CheckoutContent = ({ cartItems, totalPrice, removeFromCart, decreaseQuantity, increaseQuantity, clearCart }) => {
  const [billingDetails, setBillingDetails] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });
  const [userId, setUserId] = useState(null); // State to store user_id
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const stripe = useStripe();
  const elements = useElements();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      try {
        const parsedUser = JSON.parse(user);
        console.log('usererer', user);
        setUserId(parsedUser.id);
      } catch (err) {
        console.error("CheckoutContent - Error parsing user from localStorage:", err);
        setUserId(null);
      }
    } else {
      console.log("No user found in localStorage");
      setUserId(null);
    }
  }, []);

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const areBillingDetailsComplete = () => {
    const checks = {
      name: billingDetails.name.trim() !== "",
      email: billingDetails.email.trim() !== "" && isValidEmail(billingDetails.email),
      address: billingDetails.address.trim() !== "",
      city: billingDetails.city.trim() !== "",
      state: billingDetails.state.trim().length >= 2,
      zip: billingDetails.zip.trim() !== "",
    };
    return Object.values(checks).every((check) => check);
  };

  const fetchPaymentIntent = async () => {
    if (!areBillingDetailsComplete()) {
      throw new Error("Please fill out all billing details correctly before proceeding.");
    }

    const transformedCartItems = cartItems.map((item) => ({
      product_id: item.id || item.product_id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      size: item.size,
      color: item.color,
      image: item.image,
      vendor_id: item.vendor_id || null,
    }));

    const payload = {
      amount: Math.round(parseFloat(totalPrice) * 100),
      items: transformedCartItems,
      billing_details: {
        name: billingDetails.name,
        email: billingDetails.email,
        address: {
          line1: billingDetails.address,
          city: billingDetails.city,
          state: billingDetails.state,
          postal_code: billingDetails.zip,
          country: "US",
        },
      },
    };

    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/create-payment-intent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const rawResponse = await res.text();
      let errorMessage;
      try {
        const errorData = JSON.parse(rawResponse);
        errorMessage = errorData.error || errorData.message || `HTTP ${res.status} error`;
      } catch (e) {
        errorMessage = rawResponse || `HTTP ${res.status} error (non-JSON response)`;
      }
      throw new Error(`HTTP error! Status: ${res.status}, Message: ${errorMessage}`);
    }

    const data = await res.json();
    if (data.error || !data.clientSecret) {
      throw new Error(data.error || "No client secret received from server.");
    }
    return data.clientSecret;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setProcessing(true);

    const token = localStorage.getItem("token");
    if (!token) {
      setError("You must be logged in to complete the purchase.");
      setProcessing(false);
      window.location.href = `/login?returnUrl=${encodeURIComponent(window.location.pathname)}`;
      return;
    }

    if (!stripe || !elements) {
      setError("Stripe.js has not loaded. Please try again.");
      setProcessing(false);
      return;
    }

    try {
      const clientSecret = await fetchPaymentIntent();
      const cardElement = elements.getElement(CardElement);
      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: billingDetails.name,
            email: billingDetails.email,
            address: {
              line1: billingDetails.address,
              city: billingDetails.city,
              state: billingDetails.state,
              postal_code: billingDetails.zip,
              country: "US",
            },
          },
        },
      });

      if (stripeError) {
        setError(stripeError.message);
        setProcessing(false);
        return;
      }

      if (paymentIntent.status === "succeeded") {
        const confirmResponse = await fetch(`${API_URL}/confirm-payment`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
          },
          body: JSON.stringify({
            payment_intent_id: paymentIntent.id,
            payment_status: paymentIntent.status,
            billing_details: billingDetails,
            user_id: userId, // Pass the user_id here
          }),
        });

        if (!confirmResponse.ok) {
          throw new Error(`HTTP error! Status: ${confirmResponse.status}`);
        }

        const confirmData = await confirmResponse.json();
        if (confirmData.success) {
          setError(null);
          setProcessing(false);
          toast.success('🦄 Payment successful!!', {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          });
          clearCart();
        } else {
          throw new Error(confirmData.error || "Failed to confirm order.");
        }
      }
    } catch (err) {
      console.error("CheckoutContent - Payment Error:", err.message);
      setError(`Failed to process payment: ${err.message}`);
      setProcessing(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBillingDetails({ ...billingDetails, [name]: value.trim() });
  };

  return (
    <Box
      component="section"
      className="checkout"
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        padding: "20px",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "950px",
          backgroundColor: "#fff",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Typography
          sx={{
            fontSize: "24px",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "20px",
            color: "#000",
          }}
        >
          Checkout
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            {/* Billing Details */}
            <Grid item xs={12} md={6}>
              <Typography sx={{ fontSize: "16px", fontWeight: "bold", marginBottom: "10px" }}>
                Billing Details
              </Typography>
              <TextField
                fullWidth
                label="Full Name"
                name="name"
                value={billingDetails.name}
                onChange={handleInputChange}
                required
                margin="normal"
                sx={{ marginBottom: "10px", "& .MuiInputBase-input": { fontSize: "14px" } }}
              />
              <TextField
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                value={billingDetails.email}
                onChange={handleInputChange}
                required
                margin="normal"
                sx={{ marginBottom: "10px", "& .MuiInputBase-input": { fontSize: "14px" } }}
              />
              <TextField
                fullWidth
                label="Address"
                name="address"
                value={billingDetails.address}
                onChange={handleInputChange}
                required
                margin="normal"
                sx={{ marginBottom: "10px", "& .MuiInputBase-input": { fontSize: "14px" } }}
              />
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="City"
                    name="city"
                    value={billingDetails.city}
                    onChange={handleInputChange}
                    required
                    margin="normal"
                    sx={{ marginBottom: "10px", "& .MuiInputBase-input": { fontSize: "14px" } }}
                  />
                </Grid>
                <Grid item xs={3}>
                  <TextField
                    fullWidth
                    label="State"
                    name="state"
                    value={billingDetails.state}
                    onChange={handleInputChange}
                    required
                    margin="normal"
                    sx={{ marginBottom: "10px", "& .MuiInputBase-input": { fontSize: "14px" } }}
                  />
                </Grid>
                <Grid item xs={3}>
                  <TextField
                    fullWidth
                    label="ZIP Code"
                    name="zip"
                    value={billingDetails.zip}
                    onChange={handleInputChange}
                    required
                    margin="normal"
                    sx={{ marginBottom: "10px", "& .MuiInputBase-input": { fontSize: "14px" } }}
                  />
                </Grid>
              </Grid>
              <Typography sx={{ fontSize: "14px", fontWeight: "bold", marginBottom: "10px" }}>
                Payment Details
              </Typography>
              <Box sx={{ padding: "10px 0" }}>
                <CardElement
                  options={{
                    style: {
                      base: {
                        fontSize: "14px",
                        color: "#424770",
                        "::placeholder": { color: "#aab7c4" },
                      },
                      invalid: { color: "#9e2146" },
                    },
                  }}
                />
              </Box>
              {error && (
                <Typography sx={{ color: "#9e2146", fontSize: "14px", marginTop: "10px" }}>
                  {error}
                </Typography>
              )}
            </Grid>

            {/* Order Summary */}
            <Grid item xs={12} md={6}>
              <Typography sx={{ fontSize: "16px", fontWeight: "bold", marginBottom: "10px" }}>
                Order Summary
              </Typography>
              {Array.isArray(cartItems) && cartItems.length === 0 ? (
                <Typography sx={{ fontSize: "14px", color: "#777" }}>
                  Your cart is empty
                </Typography>
              ) : (
                Array.isArray(cartItems) &&
                cartItems.map((item, index) => (
                  <Box
                    key={item.uniqueKey || index}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      marginBottom: "10px",
                      padding: "10px",
                      borderRadius: "8px",
                      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: "50px", height: "50px", objectFit: "cover", marginRight: "10px" }}
                    />
                    <Box sx={{ flexGrow:1 }}>
                      <Typography sx={{ fontSize: "14px", fontWeight: "bold", color: "#000" }}>
                        {item.name}
                      </Typography>
                      <Typography sx={{ fontSize: "14px", color: "#777" }}>
                        ${item.price?.toFixed(1)} <strong>x {item.quantity}</strong>
                      </Typography>
                      <Typography sx={{ fontSize: "14px", color: "#777" }}>
                        Size: {item.size} | Color: {item.color}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <button
                        onClick={() => decreaseQuantity?.(item.id, item.size, item.color)}
                        style={{
                          backgroundColor: "transparent",
                          border: "none",
                          fontSize: "14px",
                          color: "#000",
                          cursor: "pointer",
                          marginRight: "5px",
                        }}
                      >
                        −
                      </button>
                      <Typography sx={{ fontSize: "14px", margin: "0 5px" }}>
                        {item.quantity}
                      </Typography>
                      <button
                        onClick={() => increaseQuantity?.(item.id, item.size, item.color)}
                        style={{
                          backgroundColor: "transparent",
                          border: "none",
                          fontSize: "14px",
                          color: "#000",
                          cursor: "pointer",
                          marginRight: "5px",
                        }}
                      >
                        +
                      </button>
                      <IconButton
                        onClick={() => removeFromCart?.(item.id, item.size, item.color)}
                        sx={{ padding: "5px" }}
                      >
                        <CloseIcon sx={{ fontSize: "16px" }} />
                      </IconButton>
                    </Box>
                  </Box>
                ))
              )}
              <Box sx={{ marginTop: "20px" }}>
                <Typography sx={{ fontSize: "16px", fontWeight: "bold", color: "#000" }}>
                  Total: <strong>${parseFloat(totalPrice).toFixed(1)}</strong>
                </Typography>
              </Box>
              <Button
                type="submit"
                disabled={!stripe || processing || !Array.isArray(cartItems) || cartItems.length === 0}
                sx={{
                  marginTop: "20px",
                  backgroundColor: "#ff6d00",
                  color: "#fff",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  fontSize: "14px",
                  fontWeight: "bold",
                  textTransform: "none",
                  "&:hover": { backgroundColor: "#e65100" },
                  "&:disabled": { backgroundColor: "#ccc", cursor: "not-allowed" },
                }}
              >
                {processing ? "Processing..." : "Pay Now"}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
    </Box>
    
  );
};

const CheckoutWithStripe = (props) => (
  <Elements stripe={stripePromise}>
    <Checkout {...props} />
  </Elements>
);

export default CheckoutWithStripe;