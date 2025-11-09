// src/pages/Dashboard.js
import React from "react";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-wrapper">
      <h2 className="dashboard-title">Welcome, Admin 👋</h2>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Students</h3>
          <p>1,245</p>
        </div>
        <div className="card">
          <h3>Total Teachers</h3>
          <p>87</p>
        </div>
        <div className="card">
          <h3>Classes Running</h3>
          <p>42</p>
        </div>
        <div className="card">
          <h3>Attendance Today</h3>
          <p>92%</p>
        </div>
      </div>

      <div className="dashboard-section performance">
        <h3>📈 Academy Performance</h3>
        <p>
          Our school has consistently achieved excellent academic results, with students excelling in both academic and co-curricular activities. Over 92% of students maintain strong attendance and discipline, while teachers ensure innovative teaching methods and a supportive environment.
        </p>
      </div>

      <div className="dashboard-section info">
        <h3>🏫 School Information</h3>
        <p><strong>Address:</strong> Dharmapuri, Salem – Opposite Main GH</p>
        <p className="highlight"><strong>Correspondent:</strong> Mr. S. Rajendran</p>
        <p className="highlight"><strong>Principal:</strong> Mrs. K. Meenakshi</p>
      </div>
    </div>
  );
};

export default Dashboard;
