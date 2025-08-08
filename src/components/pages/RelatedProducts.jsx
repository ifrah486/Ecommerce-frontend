import React from "react";

const baseURL = process.env.REACT_APP_API_URL.replace('/api', '/');


export const RelatedProducts = ({ relatedProducts }) => {
  return (
    <section className="related-products">
      <h2 className="related-title">Related Products</h2>
      <div className="products-container">
        {relatedProducts.length > 0 ? (
          relatedProducts.map((product) => (
            <div key={product.id} className="product-card">
              <img
                src={`${baseURL}${product.image?.image_url}`}
                alt={product.name}
              />
              <p className="category">{product.category?.name}</p>
              <h3>{product.name}</h3>
              <p className="price">${product.price}</p>
              <button className="add-btn">ADD +</button>
            </div>
          ))
        ) : (
          <p>No related products found.</p>
        )}
      </div>
    </section>
  );
};

