import { NavLink } from "react-router-dom";

export default function Navbar() {
  const activeClass = "text-white bg-blue-600 px-3 py-2 rounded";
  const inactiveClass = "text-gray-700 hover:bg-gray-200 px-3 py-2 rounded";

  return (
    <nav className="bg-gray-100 shadow p-4 flex justify-between items-center">
      <div className="text-xl font-bold">E-Commerce Admin</div>

      <div className="flex space-x-2">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          Home
        </NavLink>
        <NavLink
          to="/users"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          Users
        </NavLink>
        <NavLink
          to="/products"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          Products
        </NavLink>
        <NavLink
          to="/categories"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          Categories
        </NavLink>
      </div>
    </nav>
  );
}
