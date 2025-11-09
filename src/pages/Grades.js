// src/pages/Grades.js
import React, { useState } from 'react';

import '../pages/Grades.css';

const gradeData = {
  'Grade 6': [
    { name: 'Ramesh Kannan', marks: '500/492', rank: 1 },
    { name: 'Lakshmi Priya', marks: '500/488', rank: 2 },
    { name: 'Naveen Kumar', marks: '500/485', rank: 3 },
  ],
  'Grade 7': [
    { name: 'Arvind Raj', marks: '500/495', rank: 1 },
    { name: 'Bhavana Devi', marks: '500/490', rank: 2 },
    { name: 'Suresh Das', marks: '500/487', rank: 3 },
  ],
  'Grade 8': [
    { name: 'Arun Kumar', marks: '500/495', rank: 1 },
    { name: 'Arthi', marks: '500/490', rank: 2 },
    { name: 'Kavin Raj', marks: '500/488', rank: 3 },
  ],
};

const Grades = () => {
  const [selectedGrade, setSelectedGrade] = useState('Grade 6');

  return (
    <div className="page-container">
      <h2 className="page-title">Grade Summary</h2>

      <div className="card-grid">
        <div className="card">
          <h3>Average grade</h3>
          <p>B+</p>
        </div>
        <div className="card">
          <h3>Top performers</h3>
          <p>{gradeData[selectedGrade].length}</p>
        </div>
        <div className="card">
          <h3>Needs support</h3>
          <p>76</p>
        </div>
        <div className="card">
          <h3>Exams next week</h3>
          <p>12</p>
        </div>
      </div>

      {/* Dropdown for Grade Selection */}
      <div className="grades-toolbar">
        <label>Select Grade: </label>
        <select
          value={selectedGrade}
          onChange={(e) => setSelectedGrade(e.target.value)}
        >
          <option>Grade 6</option>
          <option>Grade 7</option>
          <option>Grade 8</option>
        </select>
      </div>

      {/* Top Performers Table */}
      <div className="grades-section">
        <h3>{selectedGrade} – Top Performers</h3>
        <table className="grades-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Marks</th>
            </tr>
          </thead>
          <tbody>
            {gradeData[selectedGrade].map((student) => (
              <tr key={student.rank} className={student.rank === 1 ? 'first-rank' : ''}>
                <td>{student.rank}</td>
                <td>{student.name}</td>
                <td>{student.marks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Grades;
