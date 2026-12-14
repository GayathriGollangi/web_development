import React from "react";

// Receive todo object and functions from parent component through props
const TodoItem = ({ todo, updateTask, deleteTask }) => {
  // Display individual todo object in console
  console.log(todo);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <li className="flex items-center justify-between gap-4 my-3 p-4 bg-white rounded-lg shadow-md border border-slate-200">
        {/* Display todo title */}
        <span className="text-lg font-semibold text-slate-700 flex-1">
          {todo.title}
        </span>

        {/* Display task status based on boolean value */}
        <span
          className={`text-sm font-medium ${todo.status ? "text-green-600" : "text-red-500"}`}
        >
          {todo.status ? "Done" : "Not Done"}
        </span>

        {/* Call updateTask function with the current todo ID */}
        <button
          onClick={() => updateTask(todo.id)}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition duration-200"
        >
          {todo.status ? "Undo" : "Completed"}
        </button>

        {/* Call deleteTask function with the current todo ID */}
        <button
          onClick={() => deleteTask(todo.id)}
          className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition duration-200"
        >
          Delete
        </button>
      </li>
    </div>
  );
};

export default TodoItem;
