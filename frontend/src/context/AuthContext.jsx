import React, { createContext, useState, useEffect } from 'react';
import { storage } from '../utils/storage';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = storage.get('user');
    if (savedUser) setUser(savedUser);
    setLoading(false);
  }, []);

  const login = async (userData) => {
    setUser(userData);
    storage.set('user', userData);
  };

  const logout = () => {
    setUser(null);
    storage.remove('user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};