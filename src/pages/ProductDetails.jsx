import { useCallback, useContext, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { CartContext } from "../context/CartContext";

import { getProductById } from "../services/api";

import useFetch from "../hooks/useFetch";

import "./ProductDetails.css";

function ProductDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const { addToCart } = useContext(CartContext);

  const [added, setAdded] = useState(false);

  // Keep the fetch function stable

  const fetchProduct = useCallback(() => {

    return getProductById(id);

  }, [id]);

  const {

    data: product,

    loading,

    error,

  } = useFetch(fetchProduct);

  const handleAddToCart = () => {

    if (!product) {

      return;

    }

    addToCart(product);

    setAdded(true);

    setTimeout(() => {

      setAdded(false);

    }, 2000);

  };

  if (loading) {

    return (
<div className="details-status">
<h2>Loading product...</h2>
</div>

    );

  }

  if (error) {

    return (
<div className="details-status error">
<h2>Something went wrong</h2>
<p>{error}</p>
<button onClick={() => navigate("/products")}>

          Back to Products
</button>
</div>

    );

  }

  if (!product) {

    return (
<div className="details-status error">
<h2>Product not found</h2>
<button onClick={() => navigate("/products")}>

          Back to Products
</button>
</div>

    );

  }

  return (
<div className="product-details-page">
<button

        className="back-button"

        onClick={() => navigate("/products")}
>

        ← Back to Products
</button>
<div className="product-details-card">
<div className="details-image-container">
<img

            src={product.image}

            alt={product.title}

            className="details-image"

          />
</div>
<div className="details-content">
<p className="details-category">

            {product.category}
</p>
<h1>{product.title}</h1>
<div className="details-rating">

            ⭐ {product.rating.rate} / 5
<span>

              ({product.rating.count} reviews)
</span>
</div>
<h2 className="details-price">

            ${product.price}
</h2>
<p className="details-description">

            {product.description}
</p>
<button

            className="add-cart-button"

            onClick={handleAddToCart}
>

            {added ? "✓ Added to Cart" : "Add to Cart"}
</button>

          {added && (
<button

              className="go-cart-button"

              onClick={() => navigate("/cart")}
>

              Go to Cart
</button>

          )}
</div>
</div>
</div>

  );

}

export default ProductDetails;
 