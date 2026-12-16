import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import {
  todoPostFailureAction,
  todoPostRequestAction,
  todoPostSuccessAction,
} from "../action";
const TodoInput = () => {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();
  const handleChange = (e) => {
    setTitle(e.target.value);
  };

  //post todo
  const postTodo = () => {
    dispatch(todoPostRequestAction());
    const newTodo = {
      title: title,
    };

    axios
      .post("http://localhost:3000/todos", newTodo)
      .then((res) => {
        //to the store -success
        dispatch(todoPostSuccessAction(res.data));
      })
      .catch((error) => {
        //store  ==error
        dispatch(todoPostFailureAction());
      });
  };

  const addTodo = () => {
    console.log(title);
    postTodo();
    setTitle("");
  };
  return (
    <div>
      <input
        type="text"
        onChange={handleChange}
        value={title}
        placeholder="please enter.."
      />
      <button onClick={addTodo}>Submit</button>
    </div>
  );
};

export default TodoInput;
