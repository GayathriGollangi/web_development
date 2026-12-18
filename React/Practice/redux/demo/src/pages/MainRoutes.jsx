import React from "react";
import { Route, Routes } from "react-router-dom";
import { Counter } from "../components/Counter";
import TodoList from "../components/TodoList";
import Home from "./Home";
import PrivateRoute from "../components/PrivateRoute";

const MainRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/counter"
          element={
            <PrivateRoute>
              <Counter />
            </PrivateRoute>
          }
        />
        <Route path="/todo" element={<TodoList />} />
      </Routes>
    </div>
  );
};

export default MainRoutes;
