import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../Components/Home";
import Pending from "../Components/Pending";
import Completed from "../Components/Completed";

export default function App() {
  const [todos, setTodos] = useState([]);

  return (
      <Routes>
        <Route path="/" element={<Home todos={todos} setTodos={setTodos} />} />
        <Route path="/pending" element={<Pending todos={todos} />} />
        <Route path="/completed" element={<Completed todos={todos} />} />
      </Routes>
   
  );
}
