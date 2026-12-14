import React from "react";

const TodoItem = ({ todo, updateTask, deleteTask }) => {
  console.log(todo);
  return (
    <div>
      <li>
        <span>{todo.title}</span>
        <span>-{todo.status ? "Done" : "Not Done"}</span>
        <button onClick={() => updateTask(todo.id)}>
          {todo.status ? "undo" : "completed"}
        </button>
        <button onClick={() => deleteTask(todo.id)}>Delete</button>
      </li>
    </div>
  );
};

export default TodoItem;
