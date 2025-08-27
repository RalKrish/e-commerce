import React, { useEffect, useState } from "react";
import API from "../api/api.js";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  // Fetch products and categories
  const fetchData = async () => {
    try {
      const prodRes = await API.get("/api/products");
      setProducts(prodRes.data);

      const catRes = await API.get("/api/categories");
      setCategories(catRes.data);
    } catch (err) {
      console.error(err.response?.data?.error || "Failed to fetch data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filter products by category
  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  return (
    <div className="p-6">
      {/* Welcome banner */}
      <div className="bg-blue-500 text-white p-6 rounded mb-6 text-center">
        <h1 className="text-3xl font-bold">Welcome to Our E-Commerce Store</h1>
        <p className="mt-2">Shop the best products at the best prices!</p>
      </div>

      {/* Categories filter */}
      <div className="mb-6 flex gap-2 flex-wrap">
        <button
          onClick={() => setSelectedCategory("")}
          className={`px-4 py-2 rounded border ${
            selectedCategory === "" ? "bg-blue-500 text-white" : ""
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat._id}
            onClick={() => setSelectedCategory(cat.name)}
            className={`px-4 py-2 rounded border ${
              selectedCategory === cat.name ? "bg-blue-500 text-white" : ""
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Products grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product._id}
            className="border rounded p-4 hover:shadow-lg transition-shadow"
          >
            <div className="text-xl font-bold mb-2">{product.name}</div>
            <div className="text-gray-700 mb-2">Category: {product.category}</div>
            <div className="text-green-600 font-semibold mb-2">
              ${product.price}
            </div>
            <Link
              to={`/product/${product._id}`}
              className="bg-blue-500 text-white px-4 py-2 rounded block text-center"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
