const API_URL = "https://dummyjson.com";

const formatProduct = (product) => {

  return {

    id: product.id,

    title: product.title,

    description: product.description,

    category: product.category,

    price: product.price,

    image: product.thumbnail || product.images?.[0],

    rating: {

      rate: product.rating,

      count: product.reviews?.length || 0,

    },

  };

};

export const getProducts = async () => {

  const response = await fetch(`${API_URL}/products?limit=0`);

  if (!response.ok) {

    throw new Error("Failed to fetch products");

  }

  const data = await response.json();

  return data.products.map(formatProduct);

};

export const getProductById = async (id) => {

  const response = await fetch(`${API_URL}/products/${id}`);

  if (!response.ok) {

    throw new Error("Product not found");

  }

  const data = await response.json();

  return formatProduct(data);

};

export const getProductsByCategory = async (category) => {

  const response = await fetch(

    `${API_URL}/products/category/${encodeURIComponent(category)}`

  );

  if (!response.ok) {

    throw new Error("Failed to fetch category products");

  }

  const data = await response.json();

  return data.products.map(formatProduct);

};
