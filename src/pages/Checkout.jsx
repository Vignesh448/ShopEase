import { useContext, useId, useState } from "react";

import { useNavigate } from "react-router-dom";

import { CartContext } from "../context/CartContext";

import "./Checkout.css";

function Checkout() {

  const { cartItems } = useContext(CartContext);

  const navigate = useNavigate();

  const formId = useId();

  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({

    name: "",

    email: "",

    phone: "",

    address: "",

    city: "",

    pincode: "",

    payment: "Cash on Delivery",

  });

  const [errors, setErrors] = useState({});

  const total = cartItems.reduce(

    (sum, item) => sum + item.price * item.quantity,

    0

  );

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({

      ...formData,

      [name]: value,

    });

    setErrors({

      ...errors,

      [name]: "",

    });

  };

  const validateForm = () => {

    const newErrors = {};

    if (!formData.name.trim()) {

      newErrors.name = "Name is required";

    } else if (formData.name.trim().length < 3) {

      newErrors.name =

        "Name must contain at least 3 characters";

    }

    if (!formData.email.trim()) {

      newErrors.email = "Email is required";

    } else if (

      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)

    ) {

      newErrors.email = "Enter a valid email address";

    }

    if (!formData.phone.trim()) {

      newErrors.phone = "Phone number is required";

    } else if (!/^[0-9]{10}$/.test(formData.phone)) {

      newErrors.phone =

        "Phone number must contain 10 digits";

    }

    if (!formData.address.trim()) {

      newErrors.address = "Address is required";

    } else if (formData.address.trim().length < 10) {

      newErrors.address =

        "Please enter a complete address";

    }

    if (!formData.city.trim()) {

      newErrors.city = "City is required";

    }

    if (!formData.pincode.trim()) {

      newErrors.pincode = "Pincode is required";

    } else if (!/^[0-9]{6}$/.test(formData.pincode)) {

      newErrors.pincode =

        "Pincode must contain 6 digits";

    }

    if (!formData.payment) {

      newErrors.payment =

        "Please select a payment method";

    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (validateForm()) {

      setOrderPlaced(true);

    }

  };

  if (orderPlaced) {

    return (
<div className="order-success">
<h1>🎉 Order Placed Successfully!</h1>
<p>

          Thank you for shopping with ShopEase.
</p>
<button onClick={() => navigate("/products")}>

          Continue Shopping
</button>
</div>

    );

  }

  if (cartItems.length === 0) {

    return (
<div className="checkout-empty">
<h1>Your Cart is Empty</h1>
<p>Add some products before checkout.</p>
<button onClick={() => navigate("/products")}>

          Continue Shopping
</button>
</div>

    );

  }

  return (
<div className="checkout-page">
<h1>Checkout</h1>
<div className="checkout-container">

        {/* Customer Details */}
<div className="checkout-form">
<h2>Customer Details</h2>
<form onSubmit={handleSubmit}>

            {/* Full Name */}
<label htmlFor={`${formId}-name`}>

              Full Name
</label>
<input

              id={`${formId}-name`}

              type="text"

              name="name"

              value={formData.name}

              onChange={handleChange}

              placeholder="Enter your full name"

            />

            {errors.name && (
<p className="form-error">

                {errors.name}
</p>

            )}

            {/* Email */}
<label htmlFor={`${formId}-email`}>

              Email
</label>
<input

              id={`${formId}-email`}

              type="email"

              name="email"

              value={formData.email}

              onChange={handleChange}

              placeholder="Enter your email"

            />

            {errors.email && (
<p className="form-error">

                {errors.email}
</p>

            )}

            {/* Phone */}
<label htmlFor={`${formId}-phone`}>

              Phone Number
</label>
<input

              id={`${formId}-phone`}

              type="tel"

              name="phone"

              value={formData.phone}

              onChange={handleChange}

              placeholder="10-digit phone number"

            />

            {errors.phone && (
<p className="form-error">

                {errors.phone}
</p>

            )}

            {/* Address */}
<label htmlFor={`${formId}-address`}>

              Address
</label>
<textarea

              id={`${formId}-address`}

              name="address"

              value={formData.address}

              onChange={handleChange}

              placeholder="Enter your complete address"

            />

            {errors.address && (
<p className="form-error">

                {errors.address}
</p>

            )}

            {/* City */}
<label htmlFor={`${formId}-city`}>

              City
</label>
<input

              id={`${formId}-city`}

              type="text"

              name="city"

              value={formData.city}

              onChange={handleChange}

              placeholder="Enter your city"

            />

            {errors.city && (
<p className="form-error">

                {errors.city}
</p>

            )}

            {/* Pincode */}
<label htmlFor={`${formId}-pincode`}>

              Pincode
</label>
<input

              id={`${formId}-pincode`}

              type="text"

              name="pincode"

              value={formData.pincode}

              onChange={handleChange}

              placeholder="6-digit pincode"

            />

            {errors.pincode && (
<p className="form-error">

                {errors.pincode}
</p>

            )}

            {/* Payment */}
<label htmlFor={`${formId}-payment`}>

              Payment Method
</label>
<select

              id={`${formId}-payment`}

              name="payment"

              value={formData.payment}

              onChange={handleChange}
>
<option value="Cash on Delivery">

                Cash on Delivery
</option>
<option value="Credit / Debit Card">

                Credit / Debit Card
</option>
<option value="UPI">

                UPI
</option>
</select>

            {errors.payment && (
<p className="form-error">

                {errors.payment}
</p>

            )}

            {/* Place Order */}
<button

              type="submit"

              className="place-order-button"
>

              Place Order
</button>
</form>
</div>

        {/* Order Summary */}
<div className="order-summary">
<h2>Order Summary</h2>

          {cartItems.map((item) => (
<div

              className="summary-item"

              key={item.id}
>
<img

                src={item.image}

                alt={item.title}

              />
<div>
<h3>{item.title}</h3>
<p>

                  Quantity: {item.quantity}
</p>
<p>

                  $

                  {(item.price * item.quantity).toFixed(2)}
</p>
</div>
</div>

          ))}
<hr />
<div className="summary-total">
<span>Total</span>
<strong>

              ${total.toFixed(2)}
</strong>
</div>
</div>
</div>
</div>

  );

}

export default Checkout;
 