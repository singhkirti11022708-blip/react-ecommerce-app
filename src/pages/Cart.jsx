import { useContext } from "react";
import { CartContext } from "../context/CardContext";

function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Cart</h1>

      {cart.length === 0 ? (
        <h2>Your Cart is Empty</h2>
      ) : (
        cart.map((product, index) => (
          <div
            key={index}
            style={{
              border: "1px solid black",
              margin: "10px",
              padding: "10px",
            }}
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              width="120"
            />

            <h3>{product.title}</h3>

            <p>₹ {product.price}</p>

            <button onClick={() => removeFromCart(index)}>
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;