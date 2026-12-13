import React, { useReducer } from "react";

const Counter = () => {
  const reducerFn = (currentState, actionObj) => {
    switch (actionObj.type) {
      case "inc_count": {
        return currentState + actionObj.payload;
      }
      case "dec_count": {
        return currentState - actionObj.payload;
      }
    }
  };
  const [count, dispatch] = useReducer(reducerFn, 0);

  const handleInc = () => {
    dispatch({ type: "inc_count", payload: 1 });
  };
  const handleDec = () => {
    dispatch({ type: "dec_count", payload: 1 });
  };
  return (
    <div>
      <h2>{count}</h2>
      <button onClick={handleInc}>inc</button>
      <button onClick={handleDec}>dec</button>
    </div>
  );
};

export default Counter;
