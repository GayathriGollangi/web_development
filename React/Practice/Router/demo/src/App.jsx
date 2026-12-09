import React from "react";
import { Routes, Route } from "react-router";

import Navbar from "./components/Navbar";
import AllRoutes from "./components/AllRoutes";
import { ToastContainer } from "react-toastify";

const App = () => {
  return (
    <div>
      <Navbar />
      <AllRoutes />
      <ToastContainer />
    </div>
  );
};

export default App;
