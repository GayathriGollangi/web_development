import React, { useState } from "react";

const TodoInput = () => {
  const [title, setTitle] = useState("");
  const handleChange = (e) => {
    setTitle(e.target.value);
  };

  const addTodo = () => {
    console.log(title);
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
