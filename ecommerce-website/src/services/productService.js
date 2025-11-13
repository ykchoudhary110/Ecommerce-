// Fake product list (can be replaced later with API)
const products = [
  { id: 1, name: "Men's T-Shirt", price: 499, image: "https://via.placeholder.com/200" },
  { id: 2, name: "Women's Dress", price: 1299, image: "https://via.placeholder.com/200" },
  { id: 3, name: "Sneakers", price: 2499, image: "https://via.placeholder.com/200" },
  { id: 4, name: "Jeans", price: 999, image: "https://via.placeholder.com/200" },
  { id: 5, name: "Jacket", price: 1999, image: "https://via.placeholder.com/200" },
];

// ✅ Get all products
export function getAllProducts() {
  return products;
}

// ✅ Get product by ID
export function getProductById(id) {
  return products.find((p) => p.id === parseInt(id));
}

// ✅ Search products by keyword
export function searchProducts(query) {
  return products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );
}
