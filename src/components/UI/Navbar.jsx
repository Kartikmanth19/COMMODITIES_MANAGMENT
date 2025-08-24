import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  if (!user) return null;

  return (
    <nav>
      <Link to="/products">View Products</Link>

      {(user.role === "manager") && (
        <Link to="/dashboard">Dashboard</Link>
      )}

      {(user.role === "manager" || user.role === "storeKeeper") && (
        <Link to="/manage-products">Add/Edit Products</Link>
      )}

      <button onClick={logout}>Logout</button>
    </nav>
  );
}
