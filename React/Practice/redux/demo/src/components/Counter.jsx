import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFunction, subFunction } from "../action";
import { store } from "../redux/store";
export const Counter = () => {
  const counter = useSelector((store) => store.counter);
  const dispatch = useDispatch();
  const handleInc = () => {
    dispatch(addFunction(1));
  };
  const handleDec = () => {
    dispatch(subFunction(1));
  };
  return (
    <div>
      <h3>{counter}</h3>
      <button onClick={handleInc}>increment</button>
      <button onClick={handleDec}>decrement</button>
    </div>
  );
};
