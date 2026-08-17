import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {

  const navigate = useNavigate();

  return (
<div className="product-card">
<div className="product-image-container">
<img

          src={product.image}

          alt={product.title}

          className="product-image"

        />
</div>
<div className="product-info">
<h3>{product.title}</h3>
<p className="product-category">

          {product.category}
</p>
<div className="product-bottom">
<span className="product-price">

            ${product.price}
</span>
<span className="product-rating">

            ⭐ {product.rating.rate}
</span>
</div>
<button

          className="view-details-button"

          onClick={() =>

            navigate(`/products/${product.id}`)

          }
>

          View Details
</button>
</div>
</div>

  );

}

export default ProductCard;
