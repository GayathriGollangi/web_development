import React from "react";
import { Route, Routes } from "react-router-dom";
import { Counter } from "../components/Counter";
import TodoList from "../components/TodoList";
import Home from "./Home";

const MainRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/todo" element={<TodoList />} />
      </Routes>
    </div>
  );
};

export default MainRoutes;
