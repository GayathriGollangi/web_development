import React, { useState } from "react";

const AddTodoItem = () => {
  const [title, setTitle] = useState("");

  const handleChange = (e) => {
    setTitle(e.target.value);
  };

  return (
    <div>
      <input type="text" id="inputText" onChange={handleChange} />
      <button>Add</button>
    </div>
  );
};

export default AddTodoItem;
