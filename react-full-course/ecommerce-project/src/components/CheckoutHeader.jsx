import './CheckoutHeader.css';
import { NavLink } from 'react-router';
import logoImg from '../assets/images/logo.png';
import mobileLogo from '../assets/images/mobile-logo.png';
import checkoutLockIcon from '../assets/images/icons/checkout-lock-icon.png';
function CheckoutHeader({cart}) {
    let totalQuantity = 0;
    cart && cart.forEach((cartItem)=>{
      totalQuantity += cartItem.quantity;
    });
  return (
    <>
      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <NavLink to="/">
              <img className="logo" src={logoImg} />
              <img className="mobile-logo" src={mobileLogo} />
            </NavLink>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (
            <NavLink className="return-to-home-link" to="/">
              {totalQuantity}
            </NavLink>
            )
          </div>

          <div className="checkout-header-right-section">
            <img src={checkoutLockIcon} />
          </div>
        </div>
      </div>
    </>
  );
}
export default CheckoutHeader;
