import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CardContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav
      style={{
        padding: "15px",
        background: "#f2f2f2",
        display: "flex",
        gap: "20px",
      }}
    >
      <Link to="/">Home</Link>
      <Link to="/shop">Shop</Link>
      <Link to="/cart">🛒 Cart ({cart.length})</Link>
    </nav>
  );
}

export default Navbar;