import React, { useReducer } from "react";
import TodoItem from "./TodoItem";
import AddTodoItem from "./AddTodoItem";

// Initial todo data

const initialTodos = [
  {
    id: 1,
    title: "React",
    status: false,
  },
  {
    id: 2,
    title: "JS",
    status: false,
  },
  {
    id: 3,
    title: "TS",
    status: false,
  },
];
// Reducer function handles all todo operations
// state = current todos array
// action = object containing type and payload
const todoReducerFunction = (state, action) => {
  switch (action.type) {
    // Add a new task to the existing todos array
    case "ADD_TASK":
      return [
        ...state,
        { id: Date.now(), title: action.payload, status: false },
      ];
    // Update the status of a particular task
    case "UPDATE_TASK":
      return state.map((task) =>
        task.id === action.payload ? { ...task, status: !task.status } : task,
      );
    // Delete a task based on its ID
    case "DELETE_TASK":
      return state.filter((task) => task.id !== action.payload);
    default:
      return state;
  }
};
const Todo = () => {
  // useReducer returns the current state and dispatch function
  // initialTodos is the initial state
  const [todos, dispatch] = useReducer(todoReducerFunction, initialTodos);
  // Dispatch action to update task status

  const updateTask = (id) => {
    dispatch({ type: "UPDATE_TASK", payload: id });
  };
  // Dispatch action to delete a task

  const deleteTask = (id) => {
    dispatch({ type: "DELETE_TASK", payload: id });
  };
  // Dispatch action to add a new task

  const addTask = (title) => {
    dispatch({ type: "ADD_TASK", payload: title });
  };
  return (
    <div className="min-h-screen flex flex-col justify-start items-center px-4 py-12 bg-slate-100">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6 sm:p-8">
        <h2 className="text-3xl font-bold capitalize text-slate-800 text-center mb-6">
          Todo Items
        </h2>
        <AddTodoItem addTask={addTask} />
        {/* Pass addTask function as props */}

        <ul className="mt-4 space-y-3">
          {todos.map((todo) => {
            return (
              <TodoItem
                key={todo.id} // Unique key for each todo
                todo={todo} // Pass individual todo object
                updateTask={updateTask} // Pass update function
                deleteTask={deleteTask} // Pass delete function
              />
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Todo;
