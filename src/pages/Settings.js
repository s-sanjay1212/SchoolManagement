// src/pages/Settings.js
import React from 'react';
import '../styles/Common.css';

const Settings = () => {
  return (
    <div className="page-container">
      <h2 className="page-title">System settings</h2>

      <div className="card-grid">
        <div className="card">
          <h3>Theme</h3>
          <p>Light</p>
        </div>
        <div className="card">
          <h3>Notifications</h3>
          <p>Enabled</p>
        </div>
        <div className="card">
          <h3>Auto backups</h3>
          <p>Daily</p>
        </div>
        <div className="card">
          <h3>Version</h3>
          <p>1.2.0</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
