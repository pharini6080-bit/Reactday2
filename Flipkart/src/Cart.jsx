import React, { useState } from "react";

function Cart({ cart, removeFromCart, updateQuantity, confirmOrder, goBack }) {
  const [paymentMode, setPaymentMode] = useState("");
  const [upiPin, setUpiPin] = useState("");
  const [address, setAddress] = useState("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleConfirm = () => {
    if (!address.trim()) {
      alert("Please enter your delivery address!");
      return;
    }
    if (!paymentMode) {
      alert("Please select a payment mode!");
      return;
    }
    if (paymentMode === "upi" && upiPin.length !== 4) {
      alert("Please enter your 4-digit GPay PIN!");
      return;
    }
    confirmOrder();
  };

  return (
    <div style={{ marginTop: "10px" }}>
    <h2>Your Cart</h2>

    {cart.length === 0 ? (
    <>
    <p>Your cart is empty.</p>
    <button onClick={goBack}>Go Shopping</button>
    </>
      ) : (
      <>
      {cart.map((item) => (
      <div
      key={item.id}
      style={{display: "flex",justifyContent: "space-between",alignItems: "center",marginBottom: "10px",borderBottom: "1px solid #ddd",paddingBottom: "10px",}}
            >
      <span style={{ flex: 1 }}>{item.name}</span>
      <span>₹{item.price}</span>

      <div>
      <button onClick={() => updateQuantity(item.id, -1)}>-</button>
      <span style={{ margin: "0 10px" }}>{item.quantity}</span>
      <button onClick={() => updateQuantity(item.id, 1)}>+</button>
      </div>

      <span>₹{item.price * item.quantity}</span>
      <button onClick={() => removeFromCart(item.id)}>Remove</button>
      </div>
      ))}

    <h3>Total: ₹{total}</h3>

    
    <div style={{ marginTop: "20px" }}>
    <h4>Enter Delivery Address:</h4>
    <textarea placeholder="Enter your full address..."
      value={address}
      onChange={(e) => setAddress(e.target.value)}
      rows="3"
      style={{
      width: "100%",
      padding: "8px",
      fontSize: "16px",
      marginTop: "5px",
      }}
      />
    </div>

    <div style={{ marginTop: "20px" }}>
    <h4>Select Mode of Payment:</h4>
    <label>
    <input type="radio" name="payment"
        value="card"
      onChange={(e) => setPaymentMode(e.target.value)}
      />{" "}
      Credit/Debit Card
    </label>
    <br />
   <label>
    <input
    type="radio"
    name="payment"
    value="upi"
    onChange={(e) => setPaymentMode(e.target.value)}
    />{" "}
    UPI (GPay)
    </label>
    <br />
    <label>
    <input type="radio"
      name="payment"
      value="cod"
      onChange={(e) => setPaymentMode(e.target.value)}
      />{" "}
      Cash on Delivery
      </label>

      {paymentMode === "upi" && (
      <div style={{ marginTop: "15px" }}>
      <label>Enter your 4-digit GPay PIN:</label>
      <br />
      <input type="password"
      value={upiPin}
      maxLength="4"
      onChange={(e) => setUpiPin(e.target.value)}
      placeholder="****"
      style={{marginTop: "5px",
      padding: "5px",
      width: "80px",
      textAlign: "center",
      fontSize: "18px",
      }}
      />
    </div>
    )}
  </div>

    <button
    style={{
    marginTop: "20px",
   padding: "10px 20px",
   fontSize: "16px",
   backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    }}
    onClick={handleConfirm}
    >
     Confirm Order
    </button>
   </>
    )}
    </div>
  );
}

export default Cart;
