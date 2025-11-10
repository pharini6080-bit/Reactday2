import React from "react";

function OrderedSuccess({ goHome }) {
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Order Confirmed!</h2>
      <p>Thank you for shopping with us.</p>
      <p>Your payment will be processed securely.</p>
      <button onClick={goHome}>Go to Home</button>
    </div>
  );
}

export default OrderedSuccess;
