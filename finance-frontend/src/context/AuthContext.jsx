import React, { createContext, useState, useEffect } from 'react';
import {jwtDecode} from 'jwt-decode';
import api from '../api/axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        let role = decoded.role || 'VIEWER';
        if (!role.startsWith('ROLE_')) {
          role = 'ROLE_' + role;
        }
        setUser({
          email: decoded.sub,
          role: role,
        });
      } catch (err) {
        localStorage.removeItem('token');
        setUser(null);
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await api.post('/users/login', { email, password });
    // The backend might return the token as a plain string or inside an object
    const token = response.data.token || response.data;
    
    if (!token || typeof token !== 'string') {
      throw new Error('Invalid token received from server');
    }

    localStorage.setItem('token', token);
    
    const decoded = jwtDecode(token);
    let role = decoded.role || 'VIEWER';
    if (!role.startsWith('ROLE_')) {
      role = 'ROLE_' + role;
    }
    setUser({
      email: decoded.sub,
      role: role,
    });
    return response.data;
  };

  const register = async (name, email, password, role) => {
    const response = await api.post('/users/register', { name, email, password, role });
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
