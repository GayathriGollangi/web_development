import axios from "axios";
import React, { useEffect } from "react";

const TodoList = () => {
  const getTodo = () => {
    axios
      .get("http://localhost:3000/todos")
      .then((res) => {
        console.log(res.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  useEffect(() => {
    getTodo();
  }, []);
  return <div>TodoList</div>;
};

export default TodoList;
