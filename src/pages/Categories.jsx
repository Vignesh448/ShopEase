import { NavLink, Outlet } from "react-router-dom";

import "./Categories.css";

function Categories() {

  return (
<div className="categories-page">
<section className="categories-header">
<p>SHOPEASE CATEGORIES</p>
<h1>Shop by Category</h1>
<span>

          Explore our products by choosing a category.
</span>
</section>
<nav className="category-nav">
<NavLink to="smartphones">

          Smartphones
</NavLink>
<NavLink to="laptops">

          Laptops
</NavLink>
<NavLink to="mens-shirts">

          Men's Shirts
</NavLink>
<NavLink to="womens-dresses">

          Women's Dresses
</NavLink>
<NavLink to="fragrances">

          Fragrances
</NavLink>
</nav>
<div className="category-content">
<Outlet />
</div>
</div>

  );

}

export default Categories;
 