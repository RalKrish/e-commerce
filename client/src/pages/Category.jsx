import React, { useEffect, useState } from "react";
import API from "../api/api.js";

const CategoryPage = () => {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({ name: "", description: "" });
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState("");


  const fetchCategories = async () => {
    try {
      const res = await API.get("/api/categories/getCategories");
      console.log("res line 15", res);
      setCategories(res.data);
      return res.data;
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch categories");
    }
  };

useEffect(() => {
  fetchCategories();
}, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        const res = await API.put(`/api/categories/editCategory/${editingId}`, formData);
        setCategories(
          categories.map((c) => (c._id === editingId ? res.data.category : c))
        );
        setEditingId(null);
      } else {
        const res = await API.post("/api/categories/addCategory", formData);
        console.log("res line 47", res);
        if (res?.data?.category) {

          console.log("line 50", res);
          setCategories([...categories, res.data.category]);
        }
        console.log("category front", res);
        setMsg(res.data.message);
        setFormData({ name: "", description: "" });
      }
    } catch (err) {
      setMsg(err.response?.data?.error || "Something went wrong");
    }
  };

  const handleEdit = (cat) => {
    setFormData({ name: cat.name, description: cat.description });
    setEditingId(cat._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await API.delete(`/api/categories/deleteCategory/${id}`);
      setCategories(categories.filter((c) => c._id !== id));
      setMsg("Category deleted successfully");
    } catch (err) {
      setMsg(err.response?.data?.error || "Failed to delete category");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Categories Management</h1>

      {msg && <p className="text-red-500 mb-4">{msg}</p>}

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
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 mr-2"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editingId ? "Update Category" : "Add Category"}
        </button>
      </form>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Description</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories &&
            categories.map((c) => (
              <tr key={c._id}>
                <td className="border px-4 py-2">{c.name}</td>
                <td className="border px-4 py-2">{c.description}</td>
                <td className="border px-4 py-2 space-x-2">
                  <button
                    onClick={() => handleEdit(c)}
                    className="bg-yellow-400 px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(c._id)}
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

export default CategoryPage;
