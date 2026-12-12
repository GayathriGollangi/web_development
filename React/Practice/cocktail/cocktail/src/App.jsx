import React from "react";
import { Link, createBrowserRouter } from "react-router-dom";
import About from "./pages/About";
import Navbar from "./component/Navbar";
import Error from "./pages/Error";
import Home from "./pages/Home";
import NewsLetter from "./pages/NewsLetter";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navbar />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "newsletter",
        element: <NewsLetter />,
      },
    ],
  },
]);

const App = () => {
  return <div>Cocktail</div>;
};

export default App;
