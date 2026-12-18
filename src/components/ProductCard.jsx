
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatINR } from "../utils/currency";

function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useCart();

  const isWishlisted = wishlist.some(
    (item) => item.id === product.id
  );

  return (
    <div className="product-card">
      <button
        className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
        onClick={() => toggleWishlist(product)}
        aria-label="Toggle wishlist"
      >
        {isWishlisted ? "♥" : "♡"}
      </button>

      <Link to={`/product/${product.id}`} className="product-image">
        <img src={product.image} alt={product.title} />
      </Link>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <Link to={`/product/${product.id}`} className="product-title">
          <h3>{product.title}</h3>
        </Link>

        <div className="product-rating">
          ⭐ {product.rating?.rate || "New"}
          <span> ({product.rating?.count || 0} reviews)</span>
        </div>

        <div className="product-bottom">
          <strong className="product-price">
            {formatINR(product.price)}
          </strong>

          <button
            className="add-btn"
            onClick={() => addToCart(product)}
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
