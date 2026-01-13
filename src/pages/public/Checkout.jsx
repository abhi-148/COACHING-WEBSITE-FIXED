import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Checkout.css";

const priceMap = {
  "full-stack": 49999,
  "mern": 45999,
  "data-analytics": 39999,
  "ui-ux": 29999,
  "java": 34999,
  "dsa": 37999,
};

export default function Checkout() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const basePrice = priceMap[slug] ?? 39999;
  const gst = Math.round(basePrice * 0.18);
  const discount = 5000; // fake offer
  const total = basePrice + gst - discount;

  const [method, setMethod] = useState("upi");
  const [paid, setPaid] = useState(false);

  const payNow = () => {
    // fake payment success
    setTimeout(() => setPaid(true), 800);
  };

  if (paid) {
    return (
      <div className="checkout-success">
        <h1>✅ Payment Successful</h1>
        <p>Your enrollment is confirmed.</p>
        <div className="receipt">
          <p><strong>Course:</strong> {slug.replace("-", " ")}</p>
          <p><strong>Amount Paid:</strong> ₹{total.toLocaleString()}</p>
          <p><strong>Order ID:</strong> EDU-{Date.now()}</p>
        </div>
        <button onClick={() => navigate("/student/dashboard")}>
          Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">

      <div className="checkout-card">
        <h1>Checkout</h1>
        <p className="course">
          Course: <strong>{slug.replace("-", " ")}</strong>
        </p>

        {/* PRICE */}
        <div className="price-box">
          <div><span>Course Fee</span><span>₹{basePrice.toLocaleString()}</span></div>
          <div><span>GST (18%)</span><span>₹{gst.toLocaleString()}</span></div>
          <div className="discount">
            <span>Discount</span><span>- ₹{discount.toLocaleString()}</span>
          </div>
          <div className="total">
            <span>Total</span><span>₹{total.toLocaleString()}</span>
          </div>
        </div>

        {/* METHODS */}
        <div className="methods">
          <button
            className={method === "upi" ? "active" : ""}
            onClick={() => setMethod("upi")}
          >
            UPI
          </button>
          <button
            className={method === "card" ? "active" : ""}
            onClick={() => setMethod("card")}
          >
            Card
          </button>
          <button
            className={method === "netbanking" ? "active" : ""}
            onClick={() => setMethod("netbanking")}
          >
            NetBanking
          </button>
        </div>

        {/* PAY */}
        <button className="pay-btn" onClick={payNow}>
          Pay ₹{total.toLocaleString()}
        </button>

        <div className="trust">
          🔒 Secure · PCI-DSS · Instant Confirmation
        </div>
      </div>

    </div>
  );
}
