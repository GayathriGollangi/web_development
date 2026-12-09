import React from "react";
import { Routes, Route } from "react-router";
import Home from "./components/Home";
import About from "./components/About";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
};

export default App;
