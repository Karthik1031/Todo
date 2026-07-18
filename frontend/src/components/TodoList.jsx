function TodoList({ todos, deleteTodo, editTodo }) {
  return (
    <div>
      <h2>Todo List</h2>

      {todos.length === 0 ? (
        <p>No todos available.</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <h3>{todo.title}</h3>

              <p>{todo.description}</p>

              <p>
                Status: {todo.completed ? "Completed ✅" : "Pending ⏳"}
              </p>

              <button onClick={() => editTodo(todo.id)}>
                Edit
              </button>

              <button onClick={() => deleteTodo(todo.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoList;