import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      // If no user is found in localStorage, redirect to login
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (!user) {
    // This will show briefly while redirecting or if something goes wrong
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h2>Dashboard</h2>
      <h3>Welcome, {user.name}!</h3>
      <p>Your email is: {user.email || 'Not provided'}</p>
      <p>This page will display health summaries, alerts, and navigation to other sections.</p>
      <button onClick={handleLogout} style={{ marginTop: '20px' }}>
        Logout
      </button>
    </div>
  );
};

export default DashboardPage;