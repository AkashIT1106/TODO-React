import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Pending({ todos }) {
  const navigate = useNavigate();
  const pendingTodos = todos.filter((todo) => !todo.completed);

  return (
    <div className="home-container">
      <div className="todo-card">
        <h1>Pending Tasks</h1>
        <button className="back-btn" onClick={() => navigate("/")}>
          ← Back
        </button>

        {pendingTodos.length === 0 ? (
          <p className="no-todos">No pending tasks!</p>
        ) : (
          pendingTodos.map((todo) => (
            <div key={todo.id} className="todo-item">
              <span className="todo-text">{todo.text}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
