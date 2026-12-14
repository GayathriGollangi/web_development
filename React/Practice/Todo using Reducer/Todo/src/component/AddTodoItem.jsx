import React, { useState } from "react";

const AddTodoItem = ({ addTask }) => {
  const [title, setTitle] = useState("");

  const handleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleAdd = () => {
    addTask(title);
    setTitle("");
  };
  return (
    <div>
      <input type="text" id="inputText" onChange={handleChange} />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default AddTodoItem;
