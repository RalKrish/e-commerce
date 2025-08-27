import { useState } from "react";
import API from "../api/api.js";


export default function CategoryForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await API.post("/api/categories", { name });
      setMessage(res.data.message || "Category added successfully");
      setName("");
    } catch (err) {
      setMessage(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Category Name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <button type="submit">Add Category</button>
      {message && <p>{message}</p>}
    </form>
  );
}
