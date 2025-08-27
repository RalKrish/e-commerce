import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import "./App.css";
import AppLayout from "./components/layouts/AppLayout";
import UsersPage from "./pages/Users";
import ProductsPage from "./pages/Products";
import CategoryPage from "./pages/Category";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<AppLayout />}>
          <Route path="users" element={<UsersPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="categories" element={<CategoryPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
