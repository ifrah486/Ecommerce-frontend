import React, { useState, useEffect } from "react";
import { FaSearch, FaTh, FaThList } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";
import shop_add from "../data/images/shop_add.jpg";
import { Link } from "react-router-dom";
import axios from "axios";

export const Shop = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState("grid");
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [expandedCategories, setExpandedCategories] = useState({});
  const [subCategories, setSubCategories] = useState({});
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage, setProductsPerPage] = useState(8);
  const [sortBy, setSortBy] = useState("latest");

  const BASE_URL = process.env.REACT_APP_APP_URL;

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/get-brand`
        );
        setBrands(response.data.brands);
      } catch (err) {
        console.error("Error fetching brands:", err);
        setBrands(["Geco", "Carnation", "Suppke", "WeBeyond", "Edstudy"]);
      }
    };

    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/get-categories`
        );
        
        
        setCategories(response.data.category);
      } catch (err) {
        console.error("Error fetching categories:", err);
        setCategories([]);
      }
    };

    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/products`
        );
        
        if (response.data.success) {
          const fetchedProducts = response.data.products.map((product) => ({
            id: product.id,
            name: product.name,
            price: `$${parseFloat(product.price).toFixed(2)}`,
            image: product.image?.image_url
              ? `${BASE_URL}/${product.image.image_url}`
              : "https://via.placeholder.com/150",
            created_at: product.created_at,
            category_id: product.category_id,
            brand_id: product.brand_id,
          }));
          
          setProducts(fetchedProducts);
          setFilteredProducts(fetchedProducts);
        } else {
          throw new Error("API returned success: false");
        }
      } catch (err) {
        console.error("Error fetching products:", err);
        setProducts([]);
        setFilteredProducts([]);
      }
    };

    fetchBrands();
    fetchCategories();
    fetchProducts();
  }, []);

  const toggleCategory = async (index, catId) => {
    const isExpanded = expandedCategories[index] || false;

    if (isExpanded) {
      setExpandedCategories((prev) => ({
        ...prev,
        [index]: false,
      }));
      setSelectedSubCategory("");
      return;
    }

    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/get-subcategories`,
        {
          params: { parent_id: catId },
        }
      );
      const fetchedSubCategories = response.data.subcategories || [];

      setSubCategories((prev) => ({
        ...prev,
        [index]: fetchedSubCategories,
      }));

      if (fetchedSubCategories.length > 0) {
        setExpandedCategories((prev) => ({
          ...prev,
          [index]: true,
        }));
      }
    } catch (err) {
      console.error("Error fetching subcategories:", err);
      setSubCategories((prev) => ({
        ...prev,
        [index]: [],
      }));
      setExpandedCategories((prev) => ({
        ...prev,
        [index]: false,
      }));
    }
  };

  const handleFilters = () => {
    let updatedProducts = [...products];

    if (selectedSubCategory) {
      updatedProducts = updatedProducts.filter(
        (product) => product.category_id === parseInt(selectedSubCategory)
      );
    }

    if (selectedBrand) {
      updatedProducts = updatedProducts.filter(
        (product) => product.brand_id === parseInt(selectedBrand)
      );
    }

    if (priceFilter && !isNaN(priceFilter)) {
      const priceValue = parseFloat(priceFilter);
      updatedProducts = updatedProducts.filter((product) => {
        const productPrice = parseFloat(product.price.replace("$", ""));
        return Math.abs(productPrice - priceValue) < 0.01;
      });
    }

    if (searchTerm) {
      updatedProducts = updatedProducts.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(updatedProducts);
    setCurrentPage(1);
  };

  useEffect(() => {
    handleFilters();
  }, [selectedSubCategory, selectedBrand, priceFilter, searchTerm, products]);

  const handleSort = () => {
    let sortedProducts = [...products];

    if (sortBy === "latest") {
      sortedProducts.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    } else if (sortBy === "price") {
      sortedProducts.sort((a, b) => parseFloat(a.price.replace("$", "")) - parseFloat(b.price.replace("$", "")));
    }

    setProducts(sortedProducts);
    setFilteredProducts(sortedProducts);
    setCurrentPage(1);
  };

  useEffect(() => {
    handleSort();
  }, [sortBy]);

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleProductsPerPageChange = (e) => {
    setProductsPerPage(parseInt(e.target.value));
    setCurrentPage(1);
  };

  return (
    <section className="shop-container">
      {/* Add styles to hide scrollbar for WebKit browsers */}
      <style>
        {`
          .scrollable-list::-webkit-scrollbar {
            display: none; /* Hide scrollbar for Chrome, Safari, Edge */
          }
          .scrollable-list {
            -ms-overflow-style: none; /* Hide scrollbar for IE and Edge */
          }
        `}
      </style>

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="search-btn" onClick={handleFilters}>
            <FaSearch />
          </button>
        </div>

        <h1 className="category-title">Category</h1>
        <div
          className="scrollable-list"
          style={{
            maxHeight: "200px",
            overflowY: "auto",
            paddingRight: "10px",
            scrollbarWidth: "none", // Hide scrollbar for Firefox
          }}
        >
          <ul className="category-list" style={{ padding: 0, margin: 0, listStyle: "none" }}>
            {categories.map((cat, index) => {
              
              return (
                <li
                  key={cat.id || index}
                  className={`category-item ${activeIndex === index ? "active" : ""}`}
                  style={{ padding: "8px 0" }}
                >
                  <span
                    className="category-text"
                    onClick={() => setActiveIndex(index)}
                    style={{ cursor: "pointer" }}
                  >
                    {cat.name || cat.title || cat}
                  </span>
                  <span
                    className="category-icon"
                    onClick={() => toggleCategory(index, cat.id || null)}
                    style={{ cursor: "pointer", marginLeft: "10px" }}
                  >
                    {expandedCategories[index] ? "-" : "+"}
                  </span>
                  {expandedCategories[index] && subCategories[index] && (
                    <ul
                      className="subcategory-list"
                      style={{ paddingLeft: "20px", margin: "5px 0", listStyle: "none" }}
                    >
                      {subCategories[index].map((subCat) => (
                        <li
                          key={subCat.id}
                          className="subcategory-item"
                          style={{ padding: "5px 0" }}
                        >
                          <input
                            type="radio"
                            name="subcategory"
                            id={`subcat-${subCat.id}`}
                            value={subCat.id}
                            checked={selectedSubCategory === subCat.id.toString()}
                            onChange={(e) => setSelectedSubCategory(e.target.value)}
                          />
                          <label
                            htmlFor={`subcat-${subCat.id}`}
                            className="subcategory-text"
                            style={{ marginLeft: "5px" }}
                          >
                            {subCat.name}
                          </label>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <br />
        <div className="brand-section">
          <h1 className="brand-title">Top Brand</h1>
          <div
            className="scrollable-list"
            style={{
              maxHeight: "200px",
              overflowY: "auto",
              scrollbarWidth: "none", // Hide scrollbar for Firefox
            }}
          >
            <style>
              {`
                .scrollable-list::-webkit-scrollbar {
                  display: none; /* Hide scrollbar for Chrome, Safari, Edge */
                }
                .scrollable-list {
                  -ms-overflow-style: none; /* Hide scrollbar for IE and Edge */
                }
              `}
            </style>
            <ul className="brand-list">
              {brands.map((brand, index) => (
                <li key={index} className="brand-item">
                  <input
                    type="radio"
                    name="brand"
                    id={`brand-${index}`}
                    value={typeof brand === "string" ? brand : brand.id}
                    checked={selectedBrand === (typeof brand === "string" ? brand : brand.id.toString())}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                  />
                  <label htmlFor={`brand-${index}`} className="brand-text">
                    {typeof brand === "string" ? brand : brand.name}
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="price-filter-section">
          <h1 className="price-filter-title">Filter by Price</h1>
          <div className="price-filter-input">
            <span className="price-label">Price: </span>
            <input
              type="number"
              placeholder="Add Your Price"
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="price-input"
            />
          </div>
        </div>

        <div
          className="promo-banner"
          style={{
            width: "100%",
            height: "300px",
            backgroundImage: `url(${shop_add})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: "10px",
            marginTop: "20px",
          }}
        ></div>
      </aside>

      {/* Main Content */}
      <main className="shop-main">
        <div className="shop-controls">
          <button
            className={viewMode === "grid" ? "active" : ""}
            style={{ marginBottom: "15px", marginLeft: "20px" }}
            onClick={() => setViewMode("grid")}
          >
            <FaTh style={{ fill: "white" }} />
          </button>
          <button
            className={viewMode === "list" ? "active" : ""}
            style={{ marginBottom: "15px" }}
            onClick={() => setViewMode("list")}
          >
            <FaThList />
          </button>
          <span style={{ marginLeft: "35px" }} className="total-items">
            Total Items {indexOfFirstProduct + 1}-{Math.min(indexOfLastProduct, filteredProducts.length)} of {products.length}
          </span>

          <label style={{ color: "black" }}>
            Show
            <select
              style={{ marginLeft: "15px" }}
              value={productsPerPage}
              onChange={handleProductsPerPageChange}
            >
              <option value={8}>08</option>
              <option value={12}>12</option>
              <option value={16}>16</option>
            </select>
          </label>

          <label style={{ color: "black", marginLeft: "570px" }}>
            Sort By
            <select
              style={{ marginLeft: "15px" }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="latest">Sort by latest</option>
              <option value="price">Sort by price</option>
            </select>
          </label>
        </div>

        <div className={`products ${viewMode}`}>
      {currentProducts.length === 0 ? (
        <div>No products available.</div>
      ) : (
        currentProducts.map((p) => (
          <Link key={p.id} to={`/shop-detail/${p.id}`}>
            <div className="product">
              <img
                src={p.image}
                alt={p.name}
                className="product-image"
                onError={(e) => {
                  
                  e.target.src = "https://via.placeholder.com/150";
                }}
              />
              <div className="product-details">
                <h1>{p.name}</h1>
                <p>{p.price}</p>
              </div>
            </div>
          </Link>
        ))
      )}
    </div>

        <div className="pagination" style={{ marginTop: "20px", textAlign: "center" }}>
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            style={{ marginRight: "10px" }}
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index + 1}
              onClick={() => handlePageChange(index + 1)}
              style={{
                margin: "0 5px",
                backgroundColor: currentPage === index + 1 ? "red" : "red",
                color: currentPage === index + 1 ? "#fff" : "#000",
                border: "1px solid #ddd",
                padding: "5px 10px",
              }}
            >
              {index + 1}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            style={{ marginLeft: "10px" }}
          >
            Next
          </button>
        </div>
      </main>
    </section>
  );
};