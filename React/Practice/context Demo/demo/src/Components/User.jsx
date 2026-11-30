import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

export const User = () => {
  const { isAuth, login, logout } = useContext(AppContext);

  return (
    <div>
      User
      <h1>{isAuth ? "User Authenticated" : "User Not Authenticated"}</h1>
      <button onClick={login}>Login</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
};
