import React from "react";
import UserDataProvider from "./UserDataContext";
import ThemeProvider from "./ThemeContext";
import AuthProvider from "./AuthContext";

const Provider = ({ children }) => {
  return (
    <AuthProvider>
      <ThemeProvider>
        <UserDataProvider>{children}</UserDataProvider>
      </ThemeProvider>
    </AuthProvider>
  );
};

export default Provider;
