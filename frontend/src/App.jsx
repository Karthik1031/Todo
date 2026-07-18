import { useState, useEffect } from "react";
import axios from "axios";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./styles/Todo.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/tasks/");
      setTodos(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addTodo = async (todo) => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/tasks/",
        todo
      );

      setTodos((prev) => [...prev, response.data]);
    } catch (error) {
      console.log(error);
    }
  };

  const editTodo = async (id) => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/api/tasks/${id}/`
      );

      setEditingTodo(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateTodo = async (id, updatedTodo) => {
    try {
      const response = await axios.put(
        `http://127.0.0.1:8000/api/tasks/${id}/`,
        updatedTodo
      );

      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? response.data : todo
        )
      );

      setEditingTodo(null);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/tasks/${id}/`);

      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1>Todo Application</h1>

      <TodoForm
        addTodo={addTodo}
        updateTodo={updateTodo}
        editingTodo={editingTodo}
      />

      <hr />

      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        editTodo={editTodo}
      />
    </div>
  );
}

export default App;