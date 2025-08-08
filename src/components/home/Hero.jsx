import React, { useState } from "react";
import { home, navlink } from "../data/dummydata";
import {
  Menu,
  Search,
  Check as CheckIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter } from "@mui/icons-material";
import logo from "../data/images/logo.png";
import pawIcon from "../data/images/pawIcon.png";
import { FiShoppingBag } from "react-icons/fi";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Modal,
  Box,
  IconButton,
  Typography,
  Button,
} from "@mui/material";
import bg from "../data/images/Combined Bg & Hero Image.png";

export const Hero = ({
  cartItems,
  removeFromCart,
  decreaseQuantity,
  increaseQuantity,
}) => {
  const [responsive, setResponsive] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cartModalOpen, setCartModalOpen] = useState(false);

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setDrawerOpen(open);
  };

  const toggleCartModal = (open) => () => {
    setCartModalOpen(open);
  };

  const menuItemsWithChecks = [
    { text: "Home", url: "/", checked: true },
    { text: "Dog List", url: "/dogs", checked: false },
    { text: "Shop", url: "/shop", checked: true },
    { text: "Adoption", url: "/adoption", checked: false },
    { text: "Breeder", url: "/breeder", checked: true },
    { text: "Blog", url: "/blog", checked: true },
    { text: "Contacts", url: "/contacts", checked: false },
  ];

  const totalItems = cartItems
    ? cartItems.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  const totalPrice = cartItems
    ? cartItems
        .reduce((total, item) => total + item.price * item.quantity, 0)
        .toFixed(1)
    : "0.0";

  return (
    <>
      <header className="header-container">
        <div className="logo-container">
          <img
            src={logo}
            alt="Logo"
            data-aos="zoom-in-right"
            className="logo"
          />
        </div>

        <div
          className="mobile-menu-icon"
          onClick={(e) => toggleDrawer(true)(e)}
        >
          <Menu style={{ fontSize: 32, fill: "red" }} />
        </div>

        <div className={`nav ${responsive ? "hideMenu" : ""}`}>
          {navlink.map((links, i) => (
            <Link to={links.url} key={i} data-aos="zoom-in-left">
              {links.text}
            </Link>
          ))}
        </div>

        <div className="right-section">
          <Search className="nav-icon" />
          <div style={{ position: "relative", display: "inline-block" }}>
            <FiShoppingBag
              size={30}
              onClick={toggleCartModal(true)}
              style={{ cursor: "pointer" }}
            />
            {totalItems > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-8px",
                  backgroundColor: "red",
                  color: "white",
                  borderRadius: "50%",
                  width: "20px",
                  height: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              >
                {totalItems}
              </span>
            )}
          </div>
          <button className="view-more-btn" style={{ marginBottom: "10px" }}>
            Adopt Here <span className="paw-icon">🐾</span>
          </button>
        </div>
      </header>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        PaperProps={{
          sx: {
            width: 250,
            backgroundColor: "#f8f8f8",
            paddingTop: "20px",
            overflowX: "hidden",
          },
        }}
      >
        <div
          className="mobile-drawer"
          role="presentation"
          onClick={toggleDrawer(false)}
          onKeyDown={toggleDrawer(false)}
        >
          <div className="drawer-header">
            <img
              src={logo}
              alt="Logo"
              data-aos="zoom-in-right"
              className="logo"
            />
          </div>

          <List sx={{ width: "100%", overflow: "hidden" }}>
            {menuItemsWithChecks.map((item, index) => (
              <ListItem
                button
                key={index}
                component={Link}
                to={item.url}
                sx={{
                  borderBottom: "1px solid #eee",
                  "&:hover": { backgroundColor: "#e0e0e0" },
                }}
              >
                <ListItemText primary={item.text} />
                {item.checked && (
                  <ListItemIcon sx={{ minWidth: "unset" }}>
                    <CheckIcon sx={{ color: "green" }} />
                  </ListItemIcon>
                )}
              </ListItem>
            ))}
          </List>

          <div className="social-icons-container">
            <div className="social-icons">
              <Facebook sx={{ color: "#4267B2", fontSize: 30 }} />
              <Instagram sx={{ color: "#E1306C", fontSize: 30 }} />
              <Twitter sx={{ color: "#1DA1F2", fontSize: 30 }} />
            </div>
          </div>
        </div>
      </Drawer>

      <Modal
        open={cartModalOpen}
        onClose={toggleCartModal(false)}
        aria-labelledby="mini-cart-modal"
        aria-describedby="mini-cart-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 350,
            bgcolor: "white",
            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
            p: 2,
            borderRadius: 2,
            maxHeight: "80vh",
            overflowY: "auto",
            border: "none",
            outline: "none",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 0.5,
              border: "none",
            }}
          >
            <Typography
              id="mini-cart-modal"
              variant="h6"
              component="h2"
              sx={{ fontSize: "16px" }}
            >
              Cart
            </Typography>
            <IconButton
              onClick={toggleCartModal(false)}
              sx={{ border: "none", padding: 0 }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>

          {cartItems && cartItems.length === 0 ? (
            <Typography
              variant="body1"
              sx={{ textAlign: "center", mb: 1, fontSize: "14px" }}
            >
              Your cart is empty
            </Typography>
          ) : (
            cartItems &&
            cartItems.map((item) => (
              <Box
                key={item.uniqueKey}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  mb: 3.5,
                  border: "none",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: 40,
                    height: 40,
                    objectFit: "cover",
                    marginRight: 6,
                    border: "none",
                  }}
                />
                <Box sx={{ flexGrow: 1, border: "none" }}>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Typography
                      variant="body2"
                      sx={{ mr: 0.3, fontSize: "14px" }}
                    >
                      {item.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ mr: 0.3, fontSize: "14px" }}
                    >
                      ${item.price.toFixed(1)}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ ml: "12.4px", mr: "12.4px", fontSize: "14px" }}
                    >
                      x
                    </Typography>
                    <Typography
                      component="span"
                      sx={{
                        mr: 0.3,
                        fontSize: "12px",
                        fontWeight: "600",
                        border: "1px solid #d1d5db",
                        backgroundColor: "white",
                        padding: "0 4px",
                        cursor: "pointer",
                        lineHeight: "16px",
                      }}
                      onClick={() =>
                        decreaseQuantity &&
                        decreaseQuantity(item.id, item.size, item.color)
                      }
                    >
                      −
                    </Typography>
                    <Typography
                      component="span"
                      sx={{
                        mr: 0.3,
                        fontSize: "14px",
                      }}
                    >
                      {item.quantity}
                    </Typography>
                    <Typography
                      component="span"
                      sx={{
                        mr: 0.3,
                        fontSize: "12px",
                        fontWeight: "600",
                        border: "1px solid #d1d5db",
                        backgroundColor: "white",
                        padding: "0 4px",
                        cursor: "pointer",
                        lineHeight: "16px",
                      }}
                      onClick={() =>
                        increaseQuantity &&
                        increaseQuantity(item.id, item.size, item.color)
                      }
                    >
                      +
                    </Typography>
                    <IconButton
                      onClick={() =>
                        removeFromCart &&
                        removeFromCart(item.id, item.size, item.color)
                      }
                      sx={{ border: "none", padding: "0px", ml: 0.5 }}
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </Box>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontSize: "10px" }}
                  >
                    Size: {item.size} | Color:{" "}
                    <span
                      style={{
                        backgroundColor: item.color,
                        width: "10px",
                        height: "10px",
                        display: "inline-block",
                        verticalAlign: "middle",
                      }}
                    ></span>
                  </Typography>
                </Box>
              </Box>
            ))
          )}

          <Box sx={{ mt: 0.5, mb: 0.5, border: "none" }}>
            <Typography
              variant="body2"
              fontWeight="bold"
              sx={{ fontSize: "12px" }}
            >
              TOTAL: ${totalPrice}
            </Typography>
          </Box>

          <Box sx={{ border: "none" }}>
            <Button
              variant="contained"
              fullWidth
              sx={{
                mb: 0.5,
                bgcolor: "#ff6d00",
                "&:hover": { bgcolor: "#e65100" },
                border: "none",
                boxShadow: "none",
                fontSize: "12px",
                padding: "6px",
              }}
              component={Link}
              to="/cart"
            >
              SHOPPING CART
            </Button>
            <Button
              variant="contained"
              fullWidth
              sx={{
                bgcolor: "#1c2526",
                "&:hover": { bgcolor: "#2f3b3c" },
                border: "none",
                boxShadow: "none",
                fontSize: "12px",
                padding: "6px",
              }}
              component={Link}
              to="/checkout"
              
       
            >
              CHECKOUT
            </Button>
          </Box>
        </Box>
      </Modal>

      <section className="hero" style={{ backgroundImage: `url(${bg})` }}>
        {home.map((val, i) => (
          <div className="heroContent" key={i}>
            <h3
              style={{ fontSize: "32px", fontWeight: "bold" }}
              data-aos="fade-right"
            >
              {val.text}
            </h3>
            <h2
              style={{
                fontSize: "40px",
                fontWeight: "bold",
                marginTop: "60px",
                color: "white",
              }}
              data-animation="fadeInUpBig"
              data-delay=".2s"
              data-duration="1.2s"
            >
              Best Friend <span style={{ color: "white" }}>with</span> Happy
              Time
            </h2>
            <div className="slider-desc">
              <p
                className="desc"
                style={{ fontSize: "18px" }}
                data-animation="fadeInUpBig"
                data-delay=".4s"
                data-duration="1.2s"
              >
                Human Shampoo on Dogs After six days of delirium, the jury found
                Hernandez guilty of first-degree murder.
              </p>
              <button className="view-more-btn">
                Explore Products{" "}
                <img src={pawIcon} alt="Paw Icon" className="paw-icon" />
              </button>
            </div>
          </div>
        ))}
      </section>
    </>
  );
};