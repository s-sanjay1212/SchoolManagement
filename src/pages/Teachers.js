import React from "react";
import "./Teachers.css";

const teachers = [
  { name: "Mrs. Priya", class: "10 A", subject: "Math" },
  { name: "Mr. Rajesh", class: "9 B", subject: "Science" },
  { name: "Ms. Kavitha", class: "8 C", subject: "English" },
  { name: "Mr. Suresh", class: "7 A", subject: "Social Studies" },
  { name: "Mrs. Anitha", class: "6 B", subject: "Physics" },
  { name: "Mr. Manoj", class: "5 C", subject: "Biology" },
  { name: "Ms. Rekha", class: "4 A", subject: "Chemistry" },
  { name: "Mr. Arvind", class: "3 B", subject: "Computer Science" },
  { name: "Mrs. Deepa", class: "2 C", subject: "Tamil" },
  { name: "Mr. Karthik", class: "1 A", subject: "English" },
];

const Teachers = () => {
  return (
    <div className="teachers-wrapper">
      <h2>Class Teachers</h2>
      <div className="teacher-list">
        {teachers.map((t, index) => (
          <div key={index} className="teacher-card">
            <h3>{t.name}</h3>
            <p>Class: {t.class}</p>
            <p>Subject: {t.subject}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Teachers;
