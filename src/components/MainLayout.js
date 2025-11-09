import React from "react";
import { useNavigate } from "react-router-dom";
import "./Layout.css"; // or your layout CSS

const MainLayout = ({ children }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="layout-wrapper">
      {/* Sidebar here */}
      <div className="main-content">
        {/* ✅ Top bar with Logout */}
        <div className="top-bar">
          <h1 className="app-title">SCHOOLAPP Admin Panel</h1>
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* Page content */}
        <div className="page-body">
          {children}
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
