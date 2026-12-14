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
    <div className="flex justify-center items-center gap-3 w-full max-w-xl mx-auto">
      {/* Input field to enter a new todo task */}
      <input
        type="text"
        id="inputText"
        onChange={handleChange}
        className="text-xl my-4 border border-slate-300 rounded-lg px-3 py-2 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1"
      />

      {/* Call handleAdd function when Add button is clicked */}
      <button
        onClick={handleAdd}
        className="text-lg bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition duration-200"
      >
        Add
      </button>
    </div>
  );
};

export default AddTodoItem;
