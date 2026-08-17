import { useEffect, useState } from "react";

import { useSearchParams } from "react-router-dom";

import { getProducts } from "../services/api";

import ProductCard from "../components/ProductCard";

import "./Products.css";

function Products() {

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  // Get values from URL

  const searchTerm = searchParams.get("search") || "";

  const selectedCategory =

    searchParams.get("category") || "";

  const selectedSort =

    searchParams.get("sort") || "";

  const selectedRating =

    searchParams.get("rating") || "";

  // Fetch products from API

  useEffect(() => {

    const fetchProducts = async () => {

      try {

        setLoading(true);

        setError("");

        const data = await getProducts();

        setProducts(data);

      } catch (error) {

        setError(error.message);

      } finally {

        setLoading(false);

      }

    };

    fetchProducts();

  }, []);

  // Search

  const handleSearch = (event) => {

    const value = event.target.value;

    const newParams = new URLSearchParams(searchParams);

    if (value.trim()) {

      newParams.set("search", value);

    } else {

      newParams.delete("search");

    }

    setSearchParams(newParams);

  };

  // Category filter

  const handleCategory = (event) => {

    const value = event.target.value;

    const newParams = new URLSearchParams(searchParams);

    if (value) {

      newParams.set("category", value);

    } else {

      newParams.delete("category");

    }

    setSearchParams(newParams);

  };

  // Rating filter

  const handleRating = (event) => {

    const value = event.target.value;

    const newParams = new URLSearchParams(searchParams);

    if (value) {

      newParams.set("rating", value);

    } else {

      newParams.delete("rating");

    }

    setSearchParams(newParams);

  };

  // Sort

  const handleSort = (event) => {

    const value = event.target.value;

    const newParams = new URLSearchParams(searchParams);

    if (value) {

      newParams.set("sort", value);

    } else {

      newParams.delete("sort");

    }

    setSearchParams(newParams);

  };

  // Clear all filters

  const clearFilters = () => {

    setSearchParams({});

  };

  // Get unique categories

  const categories = [

    ...new Set(

      products.map((product) => product.category)

    ),

  ];

  // Filter and sort products

  const filteredProducts = products

    .filter((product) => {

      const matchesSearch = product.title

        .toLowerCase()

        .includes(searchTerm.toLowerCase());

      const matchesCategory =

        !selectedCategory ||

        product.category === selectedCategory;

      const matchesRating =

        !selectedRating ||

        product.rating.rate >= Number(selectedRating);

      return (

        matchesSearch &&

        matchesCategory &&

        matchesRating

      );

    })

    .sort((a, b) => {

      if (selectedSort === "price-low") {

        return a.price - b.price;

      }

      if (selectedSort === "price-high") {

        return b.price - a.price;

      }

      if (selectedSort === "rating-high") {

        return b.rating.rate - a.rating.rate;

      }

      return 0;

    });

  // Loading

  if (loading) {

    return (
<div className="products-status">
<h2>Loading products...</h2>
<p>

          Please wait while we fetch the latest products.
</p>
</div>

    );

  }

  // Error

  if (error) {

    return (
<div className="products-status error">
<h2>Something went wrong</h2>
<p>{error}</p>
<button

          onClick={() => window.location.reload()}
>

          Try Again
</button>
</div>

    );

  }

  return (
<div className="products-page">

      {/* Header */}
<section className="products-header">
<p>SHOPEASE COLLECTION</p>
<h1>Explore Our Products</h1>
<span>

          Discover products selected for every style

          and need.
</span>
</section>

      {/* Search & Filters */}
<section className="products-controls">

        {/* Search */}
<input

          type="text"

          placeholder="Search products..."

          value={searchTerm}

          onChange={handleSearch}

          className="search-input"

        />

        {/* Category */}
<select

          value={selectedCategory}

          onChange={handleCategory}

          className="filter-select"
>
<option value="">

            All Categories
</option>

          {categories.map((category) => (
<option

              value={category}

              key={category}
>

              {category}
</option>

          ))}
</select>

        {/* Rating */}
<select

          value={selectedRating}

          onChange={handleRating}

          className="filter-select"
>
<option value="">

            All Ratings
</option>
<option value="4">

            ⭐ 4 & Above
</option>
<option value="3">

            ⭐ 3 & Above
</option>
<option value="2">

            ⭐ 2 & Above
</option>
</select>

        {/* Sort */}
<select

          value={selectedSort}

          onChange={handleSort}

          className="filter-select"
>
<option value="">

            Sort Products
</option>
<option value="price-low">

            Price: Low to High
</option>
<option value="price-high">

            Price: High to Low
</option>
<option value="rating-high">

            Highest Rated
</option>
</select>

        {/* Clear */}
<button

          className="clear-filters-button"

          onClick={clearFilters}
>

          Clear
</button>
</section>

      {/* Result Count */}
<div className="products-result-info">
<p>

          Showing{" "}
<strong>

            {filteredProducts.length}
</strong>{" "}

          product

          {filteredProducts.length !== 1

            ? "s"

            : ""}
</p>
</div>

      {/* Products */}

      {filteredProducts.length === 0 ? (
<div className="no-products">
<h2>No products found</h2>
<p>

            Try changing your search or filters.
</p>
<button

            onClick={clearFilters}

            className="clear-filters-button"
>

            Clear Filters
</button>
</div>

      ) : (
<section className="products-grid">

          {filteredProducts.map((product) => (
<ProductCard

              key={product.id}

              product={product}

            />

          ))}
</section>

      )}
</div>

  );

}

export default Products;
 