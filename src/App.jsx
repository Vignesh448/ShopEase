import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

import Products from "./pages/Products";

import ProductDetails from "./pages/ProductDetails";

import Categories from "./pages/Categories";

import CategoryProducts from "./pages/CategoryProducts";

import Cart from "./pages/Cart";

import Checkout from "./pages/Checkout";

import Navbar from "./components/Navbar";

function App() {

  return (
<BrowserRouter>
<Navbar />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/products" element={<Products />} />
<Route

          path="/products/:id"

          element={<ProductDetails />}

        />

        {/* Nested Categories */}
<Route

          path="/categories"

          element={<Categories />}
>
<Route

            path=":category"

            element={<CategoryProducts />}

          />
</Route>
<Route

          path="/cart"

          element={<Cart />}

        />
<Route

          path="/checkout"

          element={<Checkout />}

        />
</Routes>
</BrowserRouter>

  );

}

export default App;
 