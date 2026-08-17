import { useContext } from "react";

import { CartContext } from "../context/CartContext";

import { useNavigate } from "react-router-dom";

import "./Cart.css";

function Cart() {

  const {

    cartItems,

    removeFromCart,

    increaseQuantity,

    decreaseQuantity,

  } = useContext(CartContext);

  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(

    (total, item) => total + item.price * item.quantity,

    0

  );

  if (cartItems.length === 0) {

    return (
<div className="cart-empty">
<h2>Your Cart is Empty</h2>
<p>Add some products to your cart.</p>
<button onClick={() => navigate("/products")}>

          Continue Shopping
</button>
</div>

    );

  }

  return (
<div className="cart-page">
<h1>Shopping Cart</h1>
<div className="cart-container">
<div className="cart-items">

          {cartItems.map((item) => (
<div className="cart-item" key={item.id}>
<img src={item.image} alt={item.title} />
<div className="cart-item-info">
<h3>{item.title}</h3>
<p className="cart-price">

                  ${item.price.toFixed(2)}
</p>
<div className="quantity-controls">
<button onClick={() => decreaseQuantity(item.id)}>

                    −
</button>
<span>{item.quantity}</span>
<button onClick={() => increaseQuantity(item.id)}>

                    +
</button>
</div>
<button

                  className="remove-button"

                  onClick={() => removeFromCart(item.id)}
>

                  Remove
</button>
</div>
<div className="item-total">

                ${(item.price * item.quantity).toFixed(2)}
</div>
</div>

          ))}
</div>
<div className="cart-summary">
<h2>Order Summary</h2>
<div className="summary-row">
<span>Items</span>
<span>

              {cartItems.reduce(

                (total, item) => total + item.quantity,

                0

              )}
</span>
</div>
<div className="summary-row total">
<span>Total</span>
<span>${totalPrice.toFixed(2)}</span>
</div>
<button

            className="checkout-button"

            onClick={() => navigate("/checkout")}
>

            Proceed to Checkout
</button>
<button

            className="continue-button"

            onClick={() => navigate("/products")}
>

            Continue Shopping
</button>
</div>
</div>
</div>

  );

}

export default Cart;
 