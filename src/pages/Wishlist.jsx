
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

function Wishlist() {
  const { wishlist } = useCart();

  return (
    <main className="products-section wishlist-page">
      <div className="section-heading">
        <div>
          <span className="eyebrow">YOUR FAVORITES</span>
          <h2>My Wishlist<span>.</span></h2>
          <p>Your saved products are waiting for you.</p>
        </div>
      </div>

      {wishlist.length === 0 ? (
        <div className="message-box">
          <div className="empty-cart-icon">♡</div>
          <h2>Your wishlist is empty</h2>
          <p>Save products you love and find them here.</p>
          <Link to="/" className="primary-btn">
            Explore Products →
          </Link>
        </div>
      ) : (
        <div className="product-grid">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

export default Wishlist;
