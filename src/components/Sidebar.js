import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear(); // Clear session/token
    navigate("/login");   // Redirect to login page
  };

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">SCHOOLAPP</h2>
      <ul className="sidebar-menu">
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/students">Students</Link></li>
        <li><Link to="/teachers">Teachers</Link></li>
        <li><Link to="/grades">Grades</Link></li>
        <li><Link to="/settings">Settings</Link></li>
        <li><Link to="/timetable">Timetable</Link></li>
        <li><Link to="/Logout">Logout</Link></li>

        {/* ✅ Logout Button */}
        <li>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
