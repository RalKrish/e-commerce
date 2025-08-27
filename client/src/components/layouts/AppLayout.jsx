import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

const AppLayout = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear localStorage or token
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
        <div className=" w-[92%] flex items-center justify-around gap-4">
          <NavLink to="/" className="font-bold text-xl">
            E-Commerce
          </NavLink>

          {/* Search Bar */}
          <div className="flex gap-2 w-[60%] ">
            <input
              type="text"
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="rounded w-[80%] px-2 py-1 border-2 border-white text-black bg-white"
            />
            <button className="bg-blue-500 px-3 py-1 rounded">Search</button>
          </div>

          <div className="flex gap-6">
            <NavLink
              to="/home/products"
              className={({ isActive }) =>
                isActive ? "underline" : "hover:underline"
              }
            >
              Products
            </NavLink>
            <NavLink
              to="/home/categories"
              className={({ isActive }) =>
                isActive ? "underline" : "hover:underline"
              }
            >
              Categories
            </NavLink>
            <NavLink
              to="/home/users"
              className={({ isActive }) =>
                isActive ? "underline" : "hover:underline"
              }
            >
              Users
            </NavLink>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </nav>

      {/* Outlet for nested routes */}
      <div className="p-4">
        <Outlet context={{ searchTerm }} />
      </div>
    </div>
  );
};

export default AppLayout;
