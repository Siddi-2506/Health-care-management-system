import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/api';

const LoginPage = () => {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      setError('');
      const response = await authService.loginWithGoogle();
      // Store user info and token to simulate a session
      localStorage.setItem('user', JSON.stringify(response.data.user));
      localStorage.setItem('token', response.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError('Google login failed. Please try again.');
      console.error(err);
    }
  };

  const handleOtpLogin = async (e) => {
    e.preventDefault();
    try {
      setError('');
      const response = await authService.loginWithOtp(phone, code);
      // Store user info and token
      localStorage.setItem('user', JSON.stringify(response.data.user));
      localStorage.setItem('token', response.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid phone number or OTP. Use code 1234 to log in.');
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Login or Sign Up</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div style={{ margin: '20px', padding: '20px', border: '1px solid #ccc' }}>
        <h3>Login with Google</h3>
        <p>Click the button below to sign in using a mock Google account.</p>
        <button onClick={handleGoogleLogin}>Sign in with Google</button>
      </div>

      <div style={{ margin: '20px', padding: '20px', border: '1px solid #ccc' }}>
        <h3>Login with Phone (OTP)</h3>
        <p>Enter any phone number and use the code <strong>1234</strong> to sign in.</p>
        <form onSubmit={handleOtpLogin}>
          <div>
            <label htmlFor="phone">Phone Number:</label>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              required
            />
          </div>
          <div style={{ marginTop: '10px' }}>
            <label htmlFor="otp">OTP Code:</label>
            <input
              type="text"
              id="otp"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter code (use 1234)"
              required
            />
          </div>
          <button type="submit" style={{ marginTop: '10px' }}>Login with OTP</button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;