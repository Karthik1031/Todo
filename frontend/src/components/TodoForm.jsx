import { useState, useEffect } from "react";

function TodoForm({ addTodo, updateTodo, editingTodo }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setDescription(editingTodo.description);
      setCompleted(editingTodo.completed);
    }
  }, [editingTodo]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const todo = {
      title,
      description,
      completed,
    };

    if (editingTodo) {
      await updateTodo(editingTodo.id, todo);
    } else {
      await addTodo(todo);
    }

    setTitle("");
    setDescription("");
    setCompleted(false);
  };

  return (
    <div>
      <h2>{editingTodo ? "Edit Todo" : "Add Todo"}</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          <br />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <br />

        <div>
          <label>Description</label>
          <br />
          <textarea
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <br />

        <label>
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
          />
          Completed
        </label>

        <br />
        <br />

        <button type="submit">
          {editingTodo ? "Update Todo" : "Save Todo"}
        </button>
      </form>
    </div>
  );
}

export default TodoForm;