import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  todoFailureAction,
  todoPostSuccessAction,
  todoRequestAction,
  todoSuccessAction,
} from "../action";
import { store } from "../redux/store";
import TodoInput from "./TodoInput";

const TodoList = () => {
  const { todo, isLoading, isError } = useSelector((store) => store);
  console.log(todo);
  //   const loading = useSelector((store) => store.isLoading);
  //   const error = useSelector((store) => store.isError);

  const dispatch = useDispatch();
  const getTodo = () => {
    dispatch(todoRequestAction());
    axios
      .get("http://localhost:3000/todos")
      .then((res) => {
        console.log(res.data);
        dispatch(todoSuccessAction(res.data));
      })
      .catch((error) => {
        console.log(error);
        dispatch(todoFailureAction());
      });
  };
  useEffect(() => {
    getTodo();
  }, []);
  return (
    <div>
      TodoList
      {isLoading && <h1>Loading....</h1>}
      {isError && <h1>Error</h1>}
      <TodoInput />
      {todo.map((ele) => {
        return <div key={ele.id}>{ele.title}</div>;
      })}
    </div>
  );
};

export default TodoList;
