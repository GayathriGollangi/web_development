import React from "react";
import Login from "../pages/Login";

const PrivateRoute = ({ children }) => {
  const auth = false;
  return auth ? children : <h1>You are not authenticated</h1>;
};

export default PrivateRoute;
