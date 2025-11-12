import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home({ todos, setTodos }) {
  const [inputValue, setInputValue] = useState("");
  const navigate = useNavigate();

  const addTodo = () => {
    if (inputValue.trim() === "") {
      alert("Please enter a task!");
      return;
    }
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInputValue("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    if (newText.trim() === "") {
      deleteTodo(id);
      return;
    }
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="body">
    <div className="home-container">
      <div className="todo-card">
        <h1 style={{color:'REd'}}>My TO DO List</h1>

        <div className="input-section">
          <input
            type="text"
            className="todo-input"
            placeholder="Add a new task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addTodo()}
          />
          <button className="add-btn" onClick={addTodo}>
            Add
          </button>
        </div>

        <div className="stats">
          <span>Total: {totalCount}</span>
          <span>Completed: {completedCount}</span>
          <span>Pending: {totalCount - completedCount}</span>
        </div>

        <div className="filter-section">
          <button className="filter-btn" onClick={() => navigate("/")}>
            All
          </button>
          <button className="filter-btn" onClick={() => navigate("/pending")}>
            Pending
          </button>
          <button className="filter-btn" onClick={() => navigate("/completed")}>
            Completed
          </button>
        </div>

        <div className="todo-list">
          {todos.length === 0 ? (
            <p className="no-todos">No tasks yet!</p>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className={`todo-item ${todo.completed ? "completed" : ""}`}
              >
                <div className="todo-left">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className="todo-checkbox"
                  />
                  <span
                    className="todo-text"
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) =>
                      editTodo(todo.id, e.currentTarget.textContent)
                    }
                  >
                    {todo.text}
                  </span>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>

        {completedCount > 0 && (
          <button
            className="clear-completed-btn"
            onClick={() =>
              setTodos(todos.filter((todo) => !todo.completed))
            }
          >
            Clear Completed
          </button>
        )}
      </div>
    </div>
    </div>
  );
}
