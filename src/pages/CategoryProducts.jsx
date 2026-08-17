import { useCallback } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { getProductsByCategory } from "../services/api";

import useFetch from "../hooks/useFetch";

import "./CategoryProducts.css";

function CategoryProducts() {

  const { category } = useParams();

  const navigate = useNavigate();

  // Keep fetch function stable

  const fetchCategoryProducts = useCallback(() => {

    return getProductsByCategory(category);

  }, [category]);

  const {

    data: products,

    loading,

    error,

  } = useFetch(fetchCategoryProducts);

  const categoryNames = {

    smartphones: "Smartphones",

    laptops: "Laptops",

    "mens-shirts": "Men's Shirts",

    "womens-dresses": "Women's Dresses",

    fragrances: "Fragrances",

  };

  if (loading) {

    return (
<div className="category-status">
<h2>Loading products...</h2>
</div>

    );

  }

  if (error) {

    return (
<div className="category-status error">
<h2>Something went wrong</h2>
<p>{error}</p>
<button

          onClick={() => navigate("/categories")}
>

          Back to Categories
</button>
</div>

    );

  }

  if (!products || products.length === 0) {

    return (
<div className="category-status">
<h2>No products found</h2>
<button

          onClick={() => navigate("/categories")}
>

          Back to Categories
</button>
</div>

    );

  }

  return (
<div className="category-products">
<h2>

        {categoryNames[category] || category}
</h2>
<div className="category-products-grid">

        {products.map((product) => (
<div

            className="category-product-card"

            key={product.id}
>
<div className="category-product-image-container">
<img

                src={product.image}

                alt={product.title}

                className="category-product-image"

              />
</div>
<div className="category-product-info">
<h3>{product.title}</h3>
<div className="category-product-bottom">
<span>

                  ${product.price}
</span>
<span>

                  ⭐ {product.rating.rate}
</span>
</div>
<button

                onClick={() =>

                  navigate(

                    `/products/${product.id}`

                  )

                }
>

                View Details
</button>
</div>
</div>

        ))}
</div>
</div>

  );

}

export default CategoryProducts;
 