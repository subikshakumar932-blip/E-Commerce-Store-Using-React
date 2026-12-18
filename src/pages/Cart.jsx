
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatINR, convertToINR } from "../utils/currency";

function Cart() {
  const {
    cart,
    addToCart,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = cart.length > 0 ? 5 : 0;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <main className="empty-cart">
        <div className="empty-cart-icon">🛒</div>
        <h1>Your Cart is Empty</h1>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/" className="primary-btn">Start Shopping →</Link>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="section-heading">
        <div>
          <span className="eyebrow">YOUR SELECTION</span>
          <h2>Shopping Cart<span>.</span></h2>
        </div>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div className="cart-item-info">
                <h3>{item.title}</h3>
                <p>{item.category}</p>
                <strong>{formatINR(item.price)}</strong>

                <div className="quantity-control">
                  <button onClick={() => decreaseQuantity(item.id)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => addToCart(item)}>
                    +
                  </button>
                </div>
              </div>

              <div className="cart-item-right">
                <strong>
                  {formatINR(item.price * item.quantity)}
                </strong>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <strong>{formatINR(subtotal)}</strong>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <strong>{formatINR(shipping)}</strong>
          </div>

          <div className="summary-row total-row">
            <span>Total</span>
            <strong>{formatINR(total)}</strong>
          </div>

          <Link to="/checkout" className="primary-btn checkout-btn">
            Proceed to Checkout →
          </Link>

          <Link to="/" className="continue-link">
            Continue Shopping
          </Link>
        </aside>
      </div>
    </main>
  );
}

export default Cart;
