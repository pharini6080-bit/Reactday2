import React, { useState } from "react";
import ProductList from "./ProductList";
import Cart from "./Cart";
import OrderedSuccess from "./OrderedSuccess";

function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Phone", price: 40000 },
    { id: 2, name: "Laptop", price: 80000 },
    { id: 3, name: "Headphones", price: 2000 },
    { id: 4, name: "Smartwatch", price: 1500 },
    { id: 5, name: "PowerBank", price: 2000 },
    { id: 6, name: "Earbuds", price: 4000 },
    { id: 7, name: "Sarees", price: 1000 },
    { id: 8, name: "Tshirt", price: 750 },
    { id: 9, name: "Kurtha", price: 600 },
    { id: 10, name: "Bag", price: 1200 },
    { id: 11, name: "Shoes", price: 2000 },
    { id: 12, name: "Rings", price: 500 },
  ];
  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, change) => {
    setCart(
      cart
        .map((item) =>
        item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + change) }
        : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const confirmOrder = () => {
    setCart([]);
    setPage("success");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <header style={{ display: "flex", justifyContent: "space-between" }}>
      <h1>Flipkart</h1>
      <button onClick={() => setPage("cart")}>Cart ({cart.length})</button>
      </header>

      {page === "home" && (
        <ProductList products={products} addToCart={addToCart} />
      )}

      {page === "cart" && (
        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          updateQuantity={updateQuantity}
          confirmOrder={confirmOrder}
          goBack={() => setPage("home")}
        />
      )}

      {page === "success" && <OrderedSuccess goHome={() => setPage("home")} />}
    </div>
  );
}

export default App;
