import React from "react";
import { Link, createBrowserRouter } from "react-router-dom";
import About from "./pages/About";
import Navbar from "./component/Navbar";
import Newsletter from "./pages/NewsLetter";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Navbar />
      </>
    ),
  },
  {
    path: "/home",
    element: (
      <>
        <Navbar />
        <h1>Home</h1>
      </>
    ),
  },
  {
    path: "/about",
    element: (
      <>
        <Navbar />
        <About />
      </>
    ),
  },
  {
    path: "/newsletter",
    element: (
      <>
        <Navbar />
        <Newsletter />
      </>
    ),
  },
]);

const App = () => {
  return <div>Cocktail</div>;
};

export default App;
