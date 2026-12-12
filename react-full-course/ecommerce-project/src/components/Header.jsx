import "./Header.css";
// <a> elements reload the page by default which makes sense when using vanilla HTML, CSS, JS, but when using react we can simply use JS to switch between pages.
import { NavLink, useNavigate, useSearchParams } from "react-router";
import logoWhite from "../assets/images/logo-white.png";
import mobileLogoWhite from "../assets/images/mobile-logo-white.png";
import cartIconImg from "../assets/images/icons/cart-icon.png";
import searchIcon from "../assets/images/icons/search-icon.png";
import { useState } from "react";
function Header({ cart }) {
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search");
  const navigate = useNavigate();
  const [searchBarValue, setSearchBarValue] = useState(search || "");
  let totalQuantity = 0;
  cart &&
    cart.forEach((cartItem) => {
      totalQuantity += cartItem.quantity;
    });
  return (
    <>
      <div className="header">
        <div className="left-section">
          <NavLink to="/" className="header-link">
            <img className="logo" src={logoWhite} />
            <img className="mobile-logo" src={mobileLogoWhite} />
          </NavLink>
        </div>

        <div className="middle-section">
          <input
            className="search-bar"
            type="text"
            placeholder="Search"
            value={searchBarValue}
            onChange={(event) => {
              setSearchBarValue(event.target.value);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                // console.log(searchBarValue);
                navigate(`/?search=${searchBarValue}`);
              }
            }}
          />

          <button
            className="search-button"
            onClick={() => {
              // console.log(searchBarValue);
              navigate(`/?search=${searchBarValue}`);
            }}
          >
            <img className="search-icon" src={searchIcon} />
          </button>
        </div>

        <div className="right-section">
          <NavLink className="orders-link header-link" to="/orders">
            <span className="orders-text">Orders</span>
          </NavLink>

          <NavLink className="cart-link header-link" to="/checkout">
            <img className="cart-icon" src={cartIconImg} />
            <div className="cart-quantity">{totalQuantity}</div>
            <div className="cart-text">Cart</div>
          </NavLink>
        </div>
      </div>
    </>
  );
}
export default Header;
