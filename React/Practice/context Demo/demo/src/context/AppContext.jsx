import React, { Children, createContext, useState } from "react";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const [isAuth, setIsAuth] = useState(false);
  const login = () => {
    setIsAuth(true);
    console.log("logged in ");
  };
  const logout = () => {
    setIsAuth(false);

    console.log("logged out");
  };
  return (
    <div>
      <AppContext.Provider value={{ isAuth, login, logout }}>
        {children}
      </AppContext.Provider>
    </div>
  );
};
