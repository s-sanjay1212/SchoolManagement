import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './MenuButton.css';

const MenuButton = ({ profileName, profileImage }) => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);

  return (
    <div className="menu-button-container">
      <button className="menu-toggle" onClick={toggleMenu}>
        ☰ Menu
      </button>

      {open && (
        <div className="menu-dropdown">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/students">Students</Link>
          <Link to="/teachers">Teachers</Link>
          <Link to="/grades">Grades</Link>
          <Link to="/timetable">Timetable</Link>
          <Link to="/settings">Settings</Link>
          <Link to="/login" className="logout-link">Logout</Link>

          <div className="menu-profile">
            <img src={profileImage || 'https://via.placeholder.com/40'} alt="Profile" />
            <span>{profileName || 'Admin'}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuButton;
