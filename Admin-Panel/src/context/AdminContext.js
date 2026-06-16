import React, { createContext, useContext, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AdminContext = createContext(null);

export const AdminProvider = ({ children }) => {
  const [adminToken, setAdminToken] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (token) => {
    await AsyncStorage.setItem('adminToken', token);
    setAdminToken(token);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('adminToken');
    setAdminToken(null);
  };

  return (
    <AdminContext.Provider value={{ adminToken, isLoading, setIsLoading, login, logout }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used inside AdminProvider');
  return ctx;
};
