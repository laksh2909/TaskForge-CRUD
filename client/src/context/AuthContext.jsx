import { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE } from '../config/api';

export const AuthContext = createContext();
const AUTH_TOKEN_KEY = 'authToken';
const GUEST_DEVICE_KEY = 'guestDeviceId';

const createGuestDeviceId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `guest-${Date.now()}-${Math.random().toString(36).slice(2)}`;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem(AUTH_TOKEN_KEY));
  const [loading, setLoading] = useState(true);

  const getGuestDeviceId = () => {
    let guestDeviceId = localStorage.getItem(GUEST_DEVICE_KEY);

    if (!guestDeviceId) {
      guestDeviceId = createGuestDeviceId();
      localStorage.setItem(GUEST_DEVICE_KEY, guestDeviceId);
    }

    return guestDeviceId;
  };

  const startGuestSession = async () => {
    const guestDeviceId = getGuestDeviceId();
    const response = await axios.get(`${API_BASE}/auth/guest`, {
      params: { deviceId: guestDeviceId }
    });
    const { token: guestToken, user: guestUser, guestDeviceId: responseDeviceId } = response.data;
    localStorage.setItem(AUTH_TOKEN_KEY, guestToken);
    localStorage.setItem(GUEST_DEVICE_KEY, responseDeviceId || guestDeviceId);
    setToken(guestToken);
    setUser(guestUser);
  };

  // Check if user is logged in on mount
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        if (token) {
          await verifyToken(token);
        } else {
          await startGuestSession();
        }
      } catch (error) {
        console.error('Auth initialization failed:', error);
        localStorage.removeItem(AUTH_TOKEN_KEY);
        setToken(null);
        await startGuestSession();
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Verify token and get user data
  const verifyToken = async (authToken) => {
    const response = await axios.get(`${API_BASE}/auth/me`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });

    setUser(response.data.user);
    return response.data.user;
  };

  // Signup
  const signup = async (username, email, password, confirmPassword) => {
    try {
      const headers = token && user?.isGuest ? { Authorization: `Bearer ${token}` } : undefined;
      const response = await axios.post(`${API_BASE}/auth/signup`, {
        username,
        email,
        password,
        confirmPassword
      }, {
        headers
      });

      const { token: newToken, user: newUser } = response.data;
      localStorage.setItem(AUTH_TOKEN_KEY, newToken);
      setToken(newToken);
      setUser(newUser);

      return { success: true, message: response.data.message };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Signup failed'
      };
    }
  };

  // Login
  const login = async (email, password) => {
    try {
      const response = await axios.post(`${API_BASE}/auth/login`, {
        email,
        password
      });

      const { token: newToken, user: newUser } = response.data;
      localStorage.setItem(AUTH_TOKEN_KEY, newToken);
      setToken(newToken);
      setUser(newUser);

      return { success: true, message: response.data.message };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      };
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    setToken(null);
    setUser(null);
    startGuestSession().catch((error) => {
      console.error('Guest session reset failed:', error);
      setLoading(false);
    });
  };

  // Get auth header for API requests
  const getAuthHeader = () => {
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const value = {
    user,
    token,
    loading,
    signup,
    login,
    logout,
    isAuthenticated: !!token,
    getAuthHeader
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
