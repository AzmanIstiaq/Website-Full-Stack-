import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import AdminLogin from "./components/AdminLogin";
import CourseManager from "./components/CourseManager";
import LecturerAssigner from "./components/lecturerAssigner";
import CandidateBlocker from "./components/CandidateBlocker";
import ReportsDashboard from "./components/ReportsDashboard";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  return (
    <div>
      {loggedIn ? (
        <>
        <h2>Welcome to Admin Dashboard</h2>
        <LecturerAssigner/>
        <CourseManager />
        <CandidateBlocker />
        <ReportsDashboard />
        </>
      ) : (
        <AdminLogin onLogin={() => setLoggedIn(true)} />
      )}
    </div>
  );
}

export default App;
