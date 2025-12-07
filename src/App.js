import React, { useState } from "react";

function App() {
  // Initialize state for the to-do list
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState(""); // State for the input field

  // Function to handle adding a new to-do item
  const addTodo = () => {
    if (input) {
      setTodos([...todos, input]);
      setInput(""); // Clear the input field after adding
    }
  };

  // Function to handle deleting a to-do item
  const deleteTodo = (index) => {
    const newTodos = todos.filter((todo, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div className="App">
      <h1>Simple To-Do List</h1>

      <div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)} // Update the input state
          placeholder="Add a new task"
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => deleteTodo(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
