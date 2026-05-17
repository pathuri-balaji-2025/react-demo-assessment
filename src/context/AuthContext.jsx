import { createContext, useContext, useMemo, useState } from 'react';
import { VALID_DEMO_PHONE, normalisePhoneNumber } from '../utils/validation.js';

const AuthContext = createContext(null);
const STORAGE_KEY = 'react_demo_auth';

function readStoredAuth() {
  return window.localStorage.getItem(STORAGE_KEY) === 'true';
}

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(readStoredAuth);

  const login = (phoneNumber) => {
    if (normalisePhoneNumber(phoneNumber) !== VALID_DEMO_PHONE) {
      return { success: false, message: 'Invalid phone number. Use +254712345678 for this demo.' };
    }

    window.localStorage.setItem(STORAGE_KEY, 'true');
    setIsAuthenticated(true);
    return { success: true };
  };

  const logout = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setIsAuthenticated(false);
  };

  const value = useMemo(() => ({ isAuthenticated, login, logout }), [isAuthenticated]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
