import React from "react";
import { Routes, Route } from "react-router";

import Navbar from "./components/Navbar";
import AllRoutes from "./components/AllRoutes";

const App = () => {
  return (
    <div>
      <Navbar />
      <AllRoutes />
    </div>
  );
};

export default App;
