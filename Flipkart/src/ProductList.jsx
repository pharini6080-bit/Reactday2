import React from "react";

function ProductList({ products, addToCart }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "20px" }}>
    {products.map((product) => (
      <div
      key={product.id}
      style={{
       border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "10px",
      width: "180px",
      textAlign: "center",
      }}
      >
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
    ))}
  </div>
  );
}

export default ProductList;
