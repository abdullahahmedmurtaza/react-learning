import Header from "../../components/Header";
import "./ErrorPage.css";
import { Link } from "react-router";
function ErrorPage({cart}) {
  return (
    <>
      <Header cart={cart}/>
      <div className="not-found-container">
        <h1 className="not-found-code">404</h1>
        <p className="not-found-text">Page not found</p>
        <Link to="/" className="not-found-link">
          Go back home
        </Link>
      </div>
    </>
  );
}

export default ErrorPage;
