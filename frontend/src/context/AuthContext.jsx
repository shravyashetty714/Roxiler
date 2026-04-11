import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const API_URL = 'http://localhost:5000/api/auth';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await axios.post(`${API_URL}/login`, { email, password });
    const { token, data } = response.data;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    return data.user;
  };

  const signup = async (userData) => {
    const response = await axios.post(`${API_URL}/signup`, userData);
    const { token, data } = response.data;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    delete axios.defaults.headers.common['Authorization'];
  };

  const updatePassword = async (password) => {
    await axios.patch(`${API_URL}/update-password`, { password });
  };

  const updateProfile = async (profileData) => {
    const response = await axios.patch(`${API_URL}/update-profile`, profileData);
    const { data } = response.data;
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const getMe = async () => {
    const response = await axios.get(`${API_URL}/me`);
    const { data } = response.data;
    setUser(data.user);
    return data.user;
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updatePassword, updateProfile, getMe, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
