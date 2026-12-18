
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatINR } from "../utils/currency";

function Checkout() {
  const { cart, setCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [success, setSuccess] = useState(false);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = cart.length > 0 ? 5 : 0;
  const total = subtotal + shipping;

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (cart.length === 0) return;

    setSuccess(true);
  }

  function handleContinueShopping() {
    setCart([]);
    navigate("/");
  }

  if (success) {
    return (
      <main className="success-page">
        <div className="success-icon">✓</div>
        <h1>Order Confirmed!</h1>
        <p>Thank you, {form.name}.</p>
        <p>Your demo order has been placed successfully.</p>
        <h2>Total: {formatINR(total)}</h2>

        <button
          className="primary-btn"
          onClick={handleContinueShopping}
        >
          Continue Shopping
        </button>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="empty-cart">
        <div className="empty-cart-icon">🛒</div>
        <h1>Your cart is empty</h1>
        <p>Add products before checkout.</p>
        <Link to="/" className="primary-btn">Shop Now →</Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="section-heading">
        <div>
          <span className="eyebrow">ALMOST THERE</span>
          <h2>Checkout<span>.</span></h2>
          <p>Enter your details to complete your demo order.</p>
        </div>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Customer Details</h2>

          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            pattern="[0-9]{10}"
            placeholder="Enter 10-digit mobile number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <label htmlFor="address">Delivery Address</label>
          <textarea
            id="address"
            name="address"
            rows="4"
            placeholder="Enter your complete address"
            value={form.address}
            onChange={handleChange}
            required
          />

          <button type="submit" className="primary-btn checkout-btn">
            Confirm Demo Order →
          </button>
        </form>

        <aside className="order-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div className="summary-row" key={item.id}>
              <span>{item.title.slice(0, 24)} × {item.quantity}</span>
              <strong>
                {formatINR(item.price * item.quantity)}
              </strong>
            </div>
          ))}

          <div className="summary-row">
            <span>Subtotal</span>
            <strong>{formatINR(subtotal)}</strong>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <strong>{formatINR(shipping)}</strong>
          </div>

          <div className="summary-row total-row">
            <span>Grand Total</span>
            <strong>{formatINR(total)}</strong>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default Checkout;
