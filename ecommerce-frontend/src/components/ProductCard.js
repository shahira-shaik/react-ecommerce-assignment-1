import React from "react";

function ProductCard({ name, price, category, image, onAddToCart }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p className="category">{category}</p>
      <p className="price">₹{price.toLocaleString("en-IN")}</p>
      <button onClick={onAddToCart}>Add to Cart</button>
    </div>
  );
}
export default ProductCard;