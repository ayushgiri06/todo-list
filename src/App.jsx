import { useState } from "react"
import "./App.css"
import { NewTodosform } from "./NewTodosform"

export default function App() {
  const [todos, setTodos] = useState([])

  function addTodo(title) {
    setTodos(currentTodos => [
      ...currentTodos,
      { id: crypto.randomUUID(), title, completed: false }
    ])
  }

  function toggleTodo(id, completed) {
    setTodos(currentTodos =>
      currentTodos.map(todo =>
        todo.id === id ? { ...todo, completed } : todo
      )
    )
  }

  function deleteTodo(id) {
    setTodos(currentTodos =>
      currentTodos.filter(todo => todo.id !== id)
    )
  }

 return (
  <div className="app-container">

    <h1 className="title">My Todo List</h1>

    <NewTodosform onSubmit={addTodo} />

    <ul className="list">
      {todos.map(todo => (
        <li key={todo.id} className="todo-item">

          <div className="todo-text">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={e => toggleTodo(todo.id, e.target.checked)}
            />
            <span className={todo.completed ? "completed" : ""}>
              {todo.title}
            </span>
          </div>

          <button
            onClick={() => deleteTodo(todo.id)}
            className="delete-btn"
          >
            Delete
          </button>

        </li>
      ))}
    </ul>

    <p className="credit">Created by Ayush Kumar Giri</p>

  </div>
)}