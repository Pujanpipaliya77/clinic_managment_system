import React, { createContext, useContext, useState, useEffect } from "react";
import { getToken, getUser, setToken, setUser, clearAuth } from "../utils/storage";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    const storedUser = getUser();
    if (token && storedUser) {
      setUserState(storedUser);
    }
    setLoading(false);
  }, []);

  const loginAuth = (userData, token) => {
    setToken(token);
    setUser(userData);
    setUserState(userData);
  };

  const logoutAuth = () => {
    clearAuth();
    setUserState(null);
  };

  return (
    <AuthContext.Provider
      value={{
        loading,
        user,
        loginAuth,
        logoutAuth,
        isAuthenticated: user !== null,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);