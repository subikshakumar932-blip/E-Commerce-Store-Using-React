
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import { useCart } from "../context/CartContext";
import { formatINR } from "../utils/currency";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart, toggleWishlist, wishlist } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => controller.abort();
  }, [id]);

  if (loading) return <Loader />;

  if (error || !product) {
    return (
      <main className="empty-cart">
        <h2>Product not found</h2>
        <Link to="/" className="primary-btn">Go Home</Link>
      </main>
    );
  }

  const isWishlisted = wishlist.some(
    (item) => item.id === product.id
  );

  return (
    <main className="product-details-page">
      <Link to="/" className="back-link">← Back to Products</Link>

      <div className="product-details">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-content">
          <span className="eyebrow">{product.category}</span>

          <h1>{product.title}</h1>

          <div className="product-rating">
            ⭐ {product.rating?.rate || "New"}
            <span> ({product.rating?.count || 0} reviews)</span>
          </div>

          <h2 className="detail-price">
            {formatINR(product.price)}
          </h2>

          <p>{product.description}</p>

          <div className="details-actions">
            <button
              className="primary-btn"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>

            <button
              className="secondary-btn"
              onClick={() => toggleWishlist(product)}
            >
              {isWishlisted ? "♥ Wishlisted" : "♡ Add to Wishlist"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
