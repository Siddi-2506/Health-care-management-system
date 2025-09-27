import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';

// Import page components
import LoginPage from './components/LoginPage';
import DashboardPage from './components/DashboardPage';
import MedicalRecordsPage from './components/MedicalRecordsPage';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Digital Health Management System</h1>
        </header>
        <main>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/records" element={<MedicalRecordsPage />} />
            <Route path="/" element={<LoginPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;