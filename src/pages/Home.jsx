
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const [productResponse, categoryResponse] = await Promise.all([
          fetch("https://fakestoreapi.com/products", {
            signal: controller.signal,
          }),
          fetch("https://fakestoreapi.com/products/categories", {
            signal: controller.signal,
          }),
        ]);

        if (!productResponse.ok || !categoryResponse.ok) {
          throw new Error("Unable to load store data.");
        }

        const productData = await productResponse.json();
        const categoryData = await categoryResponse.json();

        setProducts(productData);
        setCategories(categoryData);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "all" || product.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, search, category, sort]);

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">✦ YOUR EVERYDAY SHOPPING DESTINATION</span>

          <h1>
            Discover Your
            <br />
            Next <span>Favorite Thing.</span>
          </h1>

          <p>
            Explore products you'll love. Find your style,
            discover something new and enjoy shopping.
          </p>

          <Link to="/#products" className="hero-btn">
            Explore Collection →
          </Link>

          <div className="hero-stats">
            <div>
              <strong>20+</strong>
              <span>Products</span>
            </div>
            <div>
              <strong>4</strong>
              <span>Categories</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Online Store</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle"></div>
          <div className="hero-emoji">🛍️</div>
          <div className="floating-card">✦ Happy Shopping!</div>
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR COLLECTION</span>
            <h2>Trending Products<span>.</span></h2>
            <p>Discover our handpicked collection just for you.</p>
          </div>
          <span className="result-count">
            {products.length} Products
          </span>
        </div>

        <div className="filter-bar">
          <input
            type="search"
            placeholder="⌕  Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Sort: Default</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {loading ? (
          <Loader />
        ) : error ? (
          <div className="message-box">
            <h3>Oops! Something went wrong.</h3>
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="message-box">
            <h3>No products found</h3>
            <p>Try another search or category.</p>
            <button onClick={() => {
              setSearch("");
              setCategory("all");
            }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;
