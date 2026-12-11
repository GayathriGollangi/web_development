import React from "react";
import { createBrowserRouter, Route, Link } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div>
        <h1>Hello World</h1>
        <Link to="home">Home</Link>
      </div>
    ),
  },
  {
    path: "home",
    element: <div>Home</div>,
  },
  {
    path: "about",
    element: <div>About</div>,
  },
  {
    path: "newsletter",
    element: <div>News letter</div>,
  },
  {
    path: "error",
    element: <div>Error</div>,
  },
]);

const App = () => {
  return <div>Cocktail</div>;
};

export default App;
