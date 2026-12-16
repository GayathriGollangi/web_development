import React from "react";
import { Counter } from "./components/Counter";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

const App = () => {
  return (
    <>
      <Counter />
      <TodoInput />
      <TodoList />
    </>
  );
};

export default App;
