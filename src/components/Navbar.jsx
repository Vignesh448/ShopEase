import { NavLink } from "react-router-dom";

import "./Navbar.css";

function Navbar() {

  return (
<nav className="navbar">
<h2 className="navbar-logo">ShopEase</h2>
<div className="navbar-links">
<NavLink to="/">Home</NavLink>
<NavLink to="/products">Products</NavLink>
<NavLink to="/categories">Categories</NavLink>
<NavLink to="/cart">Cart</NavLink>
<NavLink to="/checkout">Checkout</NavLink>
</div>
</nav>

  );

}

export default Navbar;
 