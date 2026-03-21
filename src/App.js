import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ResultsPage from "./pages/ResultsPage";

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("hg-theme") || "dark");
  const [resultData, setResultData] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("hg-theme", theme);
  }, [theme]);

  useEffect(() => {
    const bg = `${process.env.PUBLIC_URL}/dashboard-bg.png`;
    document.body.style.backgroundImage = `url(${bg})`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundAttachment = "fixed";
  }, []);

  const toggleTheme = () => setTheme(t => (t === "dark" ? "light" : "dark"));
  const handleResult = (data) => setResultData(data);
  const handleReset = () => setResultData(null);

  return (
    <AuthProvider>
      <BrowserRouter>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage
                    theme={theme}
                    onToggleTheme={toggleTheme}
                    onResult={handleResult}
                  />
                </ProtectedRoute>
              }
            />

            <Route
              path="/results"
              element={
                <ProtectedRoute>
                  <ResultsPage
                    theme={theme}
                    onToggleTheme={toggleTheme}
                    resultData={resultData}
                    onReset={handleReset}
                  />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AnimatePresence>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
