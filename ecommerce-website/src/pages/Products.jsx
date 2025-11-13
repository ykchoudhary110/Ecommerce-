import React from "react";
import { useAuth } from "../context/AuthContext";
import ProductCard from "../components/ProductCard";

// Men products
import menTshirt from "../assets/products/men-shirt1.jpg";
import jeans from "../assets/products/mens-jeans1.jpg";
import jacket from "../assets/products/mens-jacket1.jpg";
import shoes from "../assets/products/mens-shoes1.jpg";

// Women products
import womenDress from "../assets/products/women-dress1.jpg";
import womenTop from "../assets/products/women-top1.jpg";
import womenHeels from "../assets/products/women-heel1.jpg";

// Kids products
import kidsShirt from "../assets/products/kids-shirt1.jpg";
import kidsShorts from "../assets/products/kids-shorts1.jpg";
import kidsShoes from "../assets/products/kids-shoes1.jpg";

// Home & Living products
import sofa from "../assets/products/home-sofa1.jpg";
import lamp from "../assets/products/home-lamp1.jpg";
import rug from "../assets/products/home-rug1.jpg";
import table from "../assets/products/home-table1.jpg";

// Beauty products
import lipstick from "../assets/products/beauty-lipstick1.jpg";
import facewash from "../assets/products/beauty-facewash1.jpg";
import perfume from "../assets/products/beauty-perfume1.jpg";
import moisturizer from "../assets/products/beauty-mosturizer1.jpg";

const allProducts = [
  // Men
  { id: 1, category: "Men", brand: "Roadster", title: "Men's T-Shirt", price: 499, originalPrice: 999, discount: 50, image: menTshirt },
  { id: 2, category: "Men", brand: "Levi's", title: "Men's Jeans", price: 999, originalPrice: 1999, discount: 50, image: jeans },
  { id: 3, category: "Men", brand: "Jack & Jones", title: "Men's Jacket", price: 1999, originalPrice: 3999, discount: 50, image: jacket },
  { id: 4, category: "Men", brand: "Nike", title: "Men's Shoes", price: 2499, originalPrice: 4999, discount: 50, image: shoes },

  // Women
  { id: 5, category: "Women", brand: "Zara", title: "Women's Dress", price: 1299, originalPrice: 2599, discount: 50, image: womenDress },
  { id: 6, category: "Women", brand: "H&M", title: "Women's Top", price: 799, originalPrice: 1599, discount: 50, image: womenTop },
  { id: 7, category: "Women", brand: "Aldo", title: "Women's Heels", price: 1599, originalPrice: 3199, discount: 50, image: womenHeels },

  // Kids
  { id: 8, category: "Kids", brand: "Mothercare", title: "Kids Shirt", price: 499, originalPrice: 999, discount: 50, image: kidsShirt },
  { id: 9, category: "Kids", brand: "U.S. Polo Kids", title: "Kids Shorts", price: 699, originalPrice: 1399, discount: 50, image: kidsShorts },
  { id: 10, category: "Kids", brand: "Puma Kids", title: "Kids Shoes", price: 999, originalPrice: 1999, discount: 50, image: kidsShoes },

  // Home & Living
  { id: 11, category: "Home & Living", brand: "Ikea", title: "Sofa", price: 14999, originalPrice: 29999, discount: 50, image: sofa },
  { id: 12, category: "Home & Living", brand: "Philips", title: "Lamp", price: 1999, originalPrice: 3999, discount: 50, image: lamp },
  { id: 13, category: "Home & Living", brand: "HomeTown", title: "Rug", price: 2999, originalPrice: 5999, discount: 50, image: rug },
  { id: 14, category: "Home & Living", brand: "Ikea", title: "Coffee Table", price: 4999, originalPrice: 9999, discount: 50, image: table },

  // Beauty
  { id: 15, category: "Beauty", brand: "Maybelline", title: "Lipstick", price: 499, originalPrice: 999, discount: 50, image: lipstick },
  { id: 16, category: "Beauty", brand: "Clean & Clear", title: "Face Wash", price: 299, originalPrice: 599, discount: 50, image: facewash },
  { id: 17, category: "Beauty", brand: "Chanel", title: "Perfume", price: 5999, originalPrice: 11999, discount: 50, image: perfume },
  { id: 18, category: "Beauty", brand: "mamaearth", title: "Moisturizer", price: 399, originalPrice: 799, discount: 50, image: moisturizer },
];

function Products() {
  const { selectedCategory, searchQuery } = useAuth();

  const filteredProducts = allProducts.filter((p) => {
    const matchCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>{selectedCategory === "All" ? "All Products" : selectedCategory}</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {filteredProducts.length === 0 && (
          <p style={{ gridColumn: "1 / -1", textAlign: "center", fontSize: "18px" }}>
            No products found.
          </p>
        )}
      </div>
    </div>
  );
}

export default Products;
