import React from "react";
import useCounter from "./useCounter";

const App = () => {
  const { count, inc, dec } = useCounter();
  return (
    <div>
      <h3>{count}</h3>
      <button onClick={inc}>inc</button>
      <button onClick={dec}>dec</button>
    </div>
  );
};

export default App;
