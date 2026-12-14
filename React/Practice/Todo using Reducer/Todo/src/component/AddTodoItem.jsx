import React, { useState } from "react";

// Receive addTask function from parent component through props
const AddTodoItem = ({ addTask }) => {
  // useState manages the input field value
  // Initially, the input value is an empty string
  const [title, setTitle] = useState("");

  // Handle input field changes
  const handleChange = (e) => {
    // Update title state with the entered input value
    setTitle(e.target.value);
  };

  // Handle adding a new todo task
  const handleAdd = () => {
    // Pass the entered title to the parent component
    const add = addTask(title);

    // Clear the input field after adding the task
    setTitle("");
  };

  return (
    <div>
      {/* Input field to enter a new todo task */}
      <input type="text" id="inputText" onChange={handleChange} />

      {/* Call handleAdd function when Add button is clicked */}
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default AddTodoItem;
