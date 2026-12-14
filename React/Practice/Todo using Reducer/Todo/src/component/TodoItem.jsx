import React from "react";

// Receive todo object and functions from parent component through props
const TodoItem = ({ todo, updateTask, deleteTask }) => {
  // Display individual todo object in console
  console.log(todo);

  return (
    <div>
      <li>
        {/* Display todo title */}
        <span>{todo.title}</span>

        {/* Display task status based on boolean value */}
        <span>-{todo.status ? "Done" : "Not Done"}</span>

        {/* Call updateTask function with the current todo ID */}
        <button onClick={() => updateTask(todo.id)}>
          {/* Change button text based on task status */}
          {todo.status ? "undo" : "completed"}
        </button>

        {/* Call deleteTask function with the current todo ID */}
        <button onClick={() => deleteTask(todo.id)}>Delete</button>
      </li>
    </div>
  );
};

export default TodoItem;
