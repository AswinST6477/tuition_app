import React, { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [role, setRole] = useState(null);
  const [profileComplete, setProfileComplete] = useState(false);

  return (
    <AuthContext.Provider
      value={{ role, setRole, profileComplete, setProfileComplete }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
