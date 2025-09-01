import React, { useState } from "react";
import AuthPage from "./pages/AuthPage";
import MainLayout from "./components/MainLayout";

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <div className="app">
      {!isAuthenticated ? (
        <AuthPage onLogin={handleLogin} />
      ) : (
        <MainLayout onLogout={handleLogout} />
      )}
    </div>
  );
};

export default App;
