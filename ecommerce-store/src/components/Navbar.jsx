import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { itemCount } = useCart();
  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link className="brand" to="/">ShopEasy<span>.</span></Link>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/cart" className="cart-link">Cart <span className="cart-badge">{itemCount}</span></NavLink>
        </nav>
      </div>
    </header>
  );
}