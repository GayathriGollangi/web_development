import React, { useState } from "react";
import axios from "axios";
const TodoInput = () => {
  const [title, setTitle] = useState("");
  const handleChange = (e) => {
    setTitle(e.target.value);
  };

  //post todo
  const postTodo = () => {
    const newTodo = {
      title: title,
    };

    axios
      .post("http://localhost:3000/todos", newTodo)
      .then((res) => {
        //to the store -success
      })
      .catch((error) => {
        //store  ==error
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
