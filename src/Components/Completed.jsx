import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Completed({ todos }) {
  const navigate = useNavigate();
  const completedTodos = todos.filter((todo) => todo.completed);

  return (
    <div className="home-container">
      <div className="todo-card">
        <h1>Completed Tasks</h1>
        <button className="back-btn" onClick={() => navigate("/")}>
          ← Back
        </button>

        {completedTodos.length === 0 ? (
          <p className="no-todos">No completed tasks!</p>
        ) : (
          completedTodos.map((todo) => (
            <div key={todo.id} className="todo-item completed">
              <span className="todo-text">{todo.text}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
