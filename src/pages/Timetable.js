import React from "react";
import "./Timetable.css";

const timetable = [
  {
    period: "1",
    time: "9:00–9:45",
    schedule: {
      Monday: "Math (Priya)",
      Tuesday: "English (Kavitha)",
      Wednesday: "Science (Rajesh)",
      Thursday: "Tamil (Deepa)",
      Friday: "Social (Suresh)",
    },
  },
  {
    period: "2",
    time: "9:45–10:30",
    schedule: {
      Monday: "Science (Rajesh)",
      Tuesday: "Math (Priya)",
      Wednesday: "English (Kavitha)",
      Thursday: "PT (Arjun)",
      Friday: "Tamil (Deepa)",
    },
  },
  {
    period: "Break",
    time: "10:30–10:45",
    schedule: {
      Monday: "🧃 Break",
      Tuesday: "🧃 Break",
      Wednesday: "🧃 Break",
      Thursday: "🧃 Break",
      Friday: "🧃 Break",
    },
  },
  {
    period: "3",
    time: "10:45–11:30",
    schedule: {
      Monday: "English (Kavitha)",
      Tuesday: "Social (Suresh)",
      Wednesday: "Math (Priya)",
      Thursday: "Science (Rajesh)",
      Friday: "PT (Arjun)",
    },
  },
  {
    period: "4",
    time: "11:30–12:15",
    schedule: {
      Monday: "Tamil (Deepa)",
      Tuesday: "PT (Arjun)",
      Wednesday: "Social (Suresh)",
      Thursday: "English (Kavitha)",
      Friday: "Math (Priya)",
    },
  },
  {
    period: "Lunch",
    time: "12:15–1:00",
    schedule: {
      Monday: "🍱 Lunch",
      Tuesday: "🍱 Lunch",
      Wednesday: "🍱 Lunch",
      Thursday: "🍱 Lunch",
      Friday: "🍱 Lunch",
    },
  },
  {
    period: "5",
    time: "1:00–1:45",
    schedule: {
      Monday: "Social (Suresh)",
      Tuesday: "Tamil (Deepa)",
      Wednesday: "PT (Arjun)",
      Thursday: "Math (Priya)",
      Friday: "Science (Rajesh)",
    },
  },
  {
    period: "6",
    time: "1:45–2:30",
    schedule: {
      Monday: "PT (Arjun)",
      Tuesday: "Science (Rajesh)",
      Wednesday: "Tamil (Deepa)",
      Thursday: "Social (Suresh)",
      Friday: "English (Kavitha)",
    },
  },
  {
    period: "7",
    time: "2:30–3:15",
    schedule: {
      Monday: "English (Kavitha)",
      Tuesday: "Math (Priya)",
      Wednesday: "Science (Rajesh)",
      Thursday: "Tamil (Deepa)",
      Friday: "PT (Arjun)",
    },
  },
  {
    period: "8",
    time: "3:15–4:00",
    schedule: {
      Monday: "Free/Revision",
      Tuesday: "Free/Revision",
      Wednesday: "Free/Revision",
      Thursday: "Free/Revision",
      Friday: "Free/Revision",
    },
  },
];

const Timetable = () => {
  return (
    <div className="timetable-wrapper">
      <h2>Class 10 A Timetable</h2>
      <table className="timetable-table">
        <thead>
          <tr>
            <th>Period</th>
            <th>Time</th>
            <th>Monday</th>
            <th>Tuesday</th>
            <th>Wednesday</th>
            <th>Thursday</th>
            <th>Friday</th>
          </tr>
        </thead>
        <tbody>
          {timetable.map((row, index) => (
            <tr key={index}>
              <td>{row.period}</td>
              <td>{row.time}</td>
              <td>{row.schedule.Monday}</td>
              <td>{row.schedule.Tuesday}</td>
              <td>{row.schedule.Wednesday}</td>
              <td>{row.schedule.Thursday}</td>
              <td>{row.schedule.Friday}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Timetable;
