import React, { useState } from 'react';
import '../pages/Students.css';

const studentData = {
  'Grade 6': [
    'Arun Kumar', 'Arthi', 'Kavin Raj', 'Meena Lakshmi', 'Vishnu Prasad',
    'Sneha Suresh', 'Rohit Das', 'Priya Nair', 'Ajay Varma', 'Lavanya Iyer',
    'Manoj Babu', 'Deepika Menon', 'Sathish Kumar', 'Anjali Rao', 'Rahul Dev',
    'Swathi Sekar', 'Gokul Nath', 'Revathi Mohan', 'Karthikeya', 'Nisha Jain',
    'Harish Reddy', 'Pooja Sharma', 'Vikram Singh', 'Keerthi Anand', 'Surya Teja'
  ],
  'Grade 7': [
    'Ramesh Kannan', 'Lakshmi Priya', 'Naveen Kumar', 'Sindhu Bala', 'Arvind Raj',
    'Bhavana Devi', 'Suresh Das', 'Trisha Menon', 'Vijay Anand', 'Kavya Nair',
    'Dinesh Babu', 'Aishwarya Rao', 'Pradeep Singh', 'Neha Sharma', 'Kiran Kumar',
    'Yamini Sekar', 'Rajesh Nath', 'Shruti Mohan', 'Mahesh Iyer', 'Divya Jain',
    'Anand Reddy', 'Meera Sharma', 'Vivek Singh', 'Sandhya Anand', 'Tejas Teja'
  ],
  'Grade 8': [
    'Kumaravel', 'Janani Priya', 'Saravanan Raj', 'Madhavi Lakshmi', 'Vasanth Prasad',
    'Shalini Suresh', 'Ravi Das', 'Preethi Nair', 'Bala Varma', 'Latha Iyer',
    'Murugan Babu', 'Ramya Menon', 'Kannan Kumar', 'Ishwarya Rao', 'Raghu Dev',
    'Sowmya Sekar', 'Nataraj Nath', 'Gayathri Mohan', 'Sundar Iyer', 'Nandhini Jain',
    'Velu Reddy', 'Anitha Sharma', 'Manikandan Singh', 'Kavitha Anand', 'Arjun Teja'
  ]
};

const Students = () => {
  const [selectedGrade, setSelectedGrade] = useState('Grade 6');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = studentData[selectedGrade].filter((name) =>
    name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="student-page">
      <h2 className="student-title">Student Overview</h2>

      <div className="student-toolbar">
        <input
          type="text"
          placeholder="Search students..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          value={selectedGrade}
          onChange={(e) => setSelectedGrade(e.target.value)}
        >
          <option>Grade 6</option>
          <option>Grade 7</option>
          <option>Grade 8</option>
        </select>
      </div>

      <div className="student-grid">
        {filteredStudents.map((student, index) => (
          <div key={index} className="student-card">
            <h4>{student}</h4>
            <p>Class: {selectedGrade}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Students;
