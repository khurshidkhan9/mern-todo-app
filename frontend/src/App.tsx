import { useState, useEffect } from "react";
import { getTodos } from "./services/todoService";
import type { Todo } from "./types/todo";
import "./App.css";


function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const respnse = await getTodos();
        setTodos(respnse.data);
      } catch (error) {
        setError("Failed to fetch todos");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  if (loading) {
    return <h2>Loading Todos....</h2>
  }
  if (error) {
    return <h2>{error}</h2>
  }

  return (
    <div className="app">
      <h1>My MERN Todo App 🚀</h1>

      <p>Total Todos: {todos.length}</p>

      {todos.map((todo) => (
        <div className="todo" key={todo._id}>
          <h3>{todo.title}</h3>
          <p>{todo.description}</p>

          <span>
            {todo.completed ? "Completed " : "Pending"}
          </span>

        </div>
      ))}
    </div>
  );
}

export default App;