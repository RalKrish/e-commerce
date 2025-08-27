import React, { useEffect, useState } from "react";
import API from "../api/api.js";
import { useOutletContext } from "react-router-dom";
import { Link } from "react-router-dom";

const ProductsPage = () => {

  const {searchTerm} = useOutletContext();

  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState([]);

  const filteredProducts = products.filter((p) =>
  p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  p.category?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
  p.price.toString().includes(searchTerm)
);


  // Fetch all products
  const fetchCategories = async () => {
    try {
      const res = await API.get("/api/categories/getCategories");
      setCategories(res.data);
      console.log("res line 21", res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch categories");
    }
  };
  const fetchProducts = async () => {
    try {
      const res = await API.get("/api/products");
      setProducts(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch products");
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        const res = await API.put(
          `/api/products/editProduct/${editingId}`,
          formData
        );

        const updatedProduct = {
          ...res.data.product, // spread updated fields
          category: res.data.product.category, // category object
        };

        setProducts(
          products.map((p) => (p._id === editingId ? updatedProduct : p))
        );
        setEditingId(null);
      } else {
        const res = await API.post("/api/products/addProduct", formData);
        console.log("res line 60", res);
        const newProduct = {
          ...res.data.product, // product fields
          category: res.data.category, // replace category ID with category object
        };
        setProducts([...products, newProduct]);
        fetchCategories();
      }
      setFormData({ name: "", price: "", category: "" });
      setError("");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      price: product.price,
      category: product.category,
    });
    setEditingId(product._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;
    try {
      await API.delete(`/api/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      setError(err.response?.data?.error || "Failed to delete product");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Products Management</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <form className="mb-6 p-4 border rounded" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 mr-2"
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="border p-2 mr-2"
          required
        />
        <select
          value={formData.category || ""}
          onChange={(e) =>
            setFormData({ ...formData, category: e.target.value })
          }
          className="w-[200px] border p-2 rounded mr-3"
          required
        >
          <option value="" disabled>
            Select category
          </option>
          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editingId ? "Update Product" : "Add Product"}
        </button>
      </form>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Price</th>
            <th className="border px-4 py-2">Category</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products &&
            filteredProducts.map((p) => (
              <tr key={p._id}>
                <td className="border px-4 py-2">{p.name}</td>
                <td className="border px-4 py-2">{p.price}</td>
                <td className="border px-4 py-2">{p.category.name}</td>

                <td className="border px-4 py-2 space-x-2">
                  <button
                    onClick={() => handleEdit(p)}
                    className="bg-yellow-400 px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductsPage;
