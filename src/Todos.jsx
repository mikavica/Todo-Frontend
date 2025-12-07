import React, { useEffect, useState } from "react";
import api from "./api/api";

export default function Todos() {
const [todos, setTodos] = useState([]);

useEffect(() => {
    fetchTodos();
}, []);
async function fetchTodos() {
    try {
        const response = await api.get("/todos");
        setTodos(response.data);
    } catch (err) {
        console.error(err);
    }
}
return (
    <div>
      <h2>Your Todos</h2>
      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}



