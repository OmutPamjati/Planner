import React, { useState } from "react";
import SettingsPage from "../pages/SettingsPage";
import ProfilePage from "../pages/ProfilePage";
import TasksPage from "../pages/TasksPage";
import CalendarPage from "../pages/CalendarPage";

interface MainLayoutProps {
  onLogout: () => void;
}

type PageType = "calendar" | "tasks" | "profile" | "settings";

const MainLayout: React.FC<MainLayoutProps> = ({ onLogout }) => {
  const [currentPage, setCurrentPage] = useState<PageType>("calendar");

  const renderPage = () => {
    switch (currentPage) {
      case "calendar":
        return <CalendarPage />;
      case "tasks":
        return <TasksPage />;
      case "profile":
        return <ProfilePage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <CalendarPage />;
    }
  };

  return (
    <div className="main-container">
      <header className="header">
        <h1>Планировщик задач</h1>
        <button onClick={onLogout} className="logout-btn">
          Выйти
        </button>
      </header>

      <main className="content">{renderPage()}</main>

      <nav className="bottom-nav">
        <button
          className={`nav-btn ${currentPage === "calendar" ? "active" : ""}`}
          onClick={() => setCurrentPage("calendar")}
        >
          Календарь
        </button>
        <button
          className={`nav-btn ${currentPage === "tasks" ? "active" : ""}`}
          onClick={() => setCurrentPage("tasks")}
        >
          Задачи
        </button>
        <button
          className={`nav-btn ${currentPage === "profile" ? "active" : ""}`}
          onClick={() => setCurrentPage("profile")}
        >
          Профиль
        </button>
        <button
          className={`nav-btn ${currentPage === "settings" ? "active" : ""}`}
          onClick={() => setCurrentPage("settings")}
        >
          Настройки
        </button>
      </nav>
    </div>
  );
};

export default MainLayout;
