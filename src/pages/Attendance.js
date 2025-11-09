import React, { useState } from "react";
import './Attendance.css';

const mockStudents = [
  { id: "S001", name: "Aarav Sharma" },
  { id: "S002", name: "Diya Patel" },
  { id: "S003", name: "Rohan Gupta" },
];

const Attendance = () => {
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [map, setMap] = useState({});

  const toggle = (id) => {
    setMap((m) => ({ ...m, [id]: m[id] === "Present" ? "Absent" : "Present" }));
  };

  const presentCount = Object.values(map).filter((v) => v === "Present").length;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded shadow p-4 flex items-center gap-4">
        <div>
          <label className="block text-sm text-gray-600">Date</label>
          <input
            type="date"
            className="border rounded px-3 py-2"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="ml-auto text-gray-700">
          Present: <span className="font-semibold">{presentCount}</span> / {mockStudents.length}
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <table className="min-w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">ID</th>
              <th className="p-2">Name</th>
              <th className="p-2">Status</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {mockStudents.map((s) => (
              <tr key={s.id} className="border-b">
                <td className="p-2">{s.id}</td>
                <td className="p-2">{s.name}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      map[s.id] === "Present"
                        ? "bg-green-100 text-green-700"
                        : map[s.id] === "Absent"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {map[s.id] || "Not marked"}
                  </span>
                </td>
                <td className="p-2">
                  <button
                    onClick={() => toggle(s.id)}
                    className="px-3 py-1 rounded bg-primary text-white hover:bg-primary-dark"
                  >
                    Toggle
                  </button>
                </td>
              </tr>
            ))}
            {mockStudents.length === 0 && (
              <tr>
                <td className="p-2 text-gray-500" colSpan={4}>
                  No students.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;
