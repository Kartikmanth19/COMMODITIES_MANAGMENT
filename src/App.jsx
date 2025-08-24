import React, { useState, useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import AppRoutes from "./routes";
import Navbar from "./components/UI/Navbar";
import ThemeSwitcher from "./components/UI/ThemeSwitcher";

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <ThemeSwitcher theme={theme} setTheme={setTheme} />
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
