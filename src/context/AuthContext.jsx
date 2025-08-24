import React, { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email, password) => {
    // Simulate users
    if (email === "manager@sys.com" && password === "manager") {
      setUser({ email, role: "manager" });
      localStorage.setItem("user", JSON.stringify({ email, role: "manager" }));
      return true;
    }
    if (email === "store@sys.com" && password === "store") {
      setUser({ email, role: "storeKeeper" });
      localStorage.setItem("user", JSON.stringify({ email, role: "storeKeeper" }));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
