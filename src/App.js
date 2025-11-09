import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Attendance from "./pages/Attendance";
import Grades from "./pages/Grades";
import Settings from "./pages/Settings";
import Timetable from "./pages/Timetable";
import Teachers from "./pages/Teachers";
import Profile from "./pages/Profile";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";


function App() {
  const [profileName, setProfileName] = useState('');
  const [profileImage, setProfileImage] = useState('');

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout profileName={profileName} profileImage={profileImage} />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="students" element={<Students />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="grades" element={<Grades />} />
          <Route path="settings" element={<Settings />} />
          <Route path="timetable" element={<Timetable />} />
          <Route path="teachers" element={<Teachers />} />
          <Route
            path="profile"
            element={
              <Profile
                setProfileName={setProfileName}
                setProfileImage={setProfileImage}
              />
            }
          />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
