import React from "react";
import Home from "../pages/Home";
import About from "../pages/About";
import Users from "../pages/Users";
import User from "../pages/User";
import { Route, Routes } from "react-router";
import PrivateRoute from "./PrivateRoute";

const AllRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/users"
          element={
            <PrivateRoute>
              <Users />
            </PrivateRoute>
          }
        />
        <Route path="/user/:id" element={<User />} />
      </Routes>
    </>
  );
};

export default AllRoutes;
