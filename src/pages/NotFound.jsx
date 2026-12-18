
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>Sorry! The page you are looking for doesn't exist.</p>

      <Link to="/" className="primary-btn">
        Back to Home
      </Link>
    </main>
  );
}

export default NotFound;
