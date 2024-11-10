import { createContext, useState,useEffect } from 'react';
import { setAuthToken } from '../api';

export const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);
  useEffect(() => {
    // Check localStorage for token on app load
    const token = localStorage.getItem('authToken');
    if (token) {
     
      setAuthToken(token); // Set token in headers for API requests
    }
  }, []);

  return <AuthContext.Provider value={{ auth, setAuth }}>{children}</AuthContext.Provider>;
};
