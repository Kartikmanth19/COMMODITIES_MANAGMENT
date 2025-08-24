import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Auth/Login";
import Dashboard from "./components/Dashboard/Dashboard";
import Products from "./components/Products/Products";
import ManageProducts from "./components/Products/ManageProducts";
import { useAuth } from "./context/AuthContext";

function PrivateRoute({ children, roles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/products" />;
  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard"
        element={
          <PrivateRoute roles={["manager"]}>
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route path="/products"
        element={
          <PrivateRoute roles={["manager", "storeKeeper"]}>
            <Products />
          </PrivateRoute>
        }
      />
      <Route path="/manage-products"
        element={
          <PrivateRoute roles={["manager", "storeKeeper"]}>
            <ManageProducts />
          </PrivateRoute>
        }
      />
      <Route path="*" element={<Navigate to="/products" />} />
    </Routes>
  );
}
