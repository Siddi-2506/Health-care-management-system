import axios from 'axios';

// The backend is expected to be running on port 5000
const API_URL = 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Authentication Service
 */
export const authService = {
  // Simulate Google Login. In a real app, this would take a tokenId from a Google login button.
  loginWithGoogle: () => {
    // The backend controller uses a mock payload, so no body is needed for this mock request.
    return api.post('/auth/google');
  },

  // Login with phone and OTP
  loginWithOtp: (phone, code) => {
    return api.post('/auth/otp/verify', { phone, code });
  },
};

// You can add other services here as the app grows
// export const recordService = { ... };

export default api;