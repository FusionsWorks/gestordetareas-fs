import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetch("http://localhost:5055/api/tasks")
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  const addTask = () => {
  if (!title.trim()) return;
  fetch("http://localhost:5055/api/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title })
  })
    .then(res => res.json())
    .then(newTask => {
      setTasks([...tasks, newTask]);
      setTitle("");
    })
    .catch(err => console.error("Error:", err));
};
  const deleteTask = (id) => {
    fetch(`http://localhost:5055/api/tasks/${id}`, {
      method: "DELETE"
    })
    .then(() => {
      setTasks(tasks.filter(t => t.id !== id));
    });
  };

  const toggleTask = (id) => {
  fetch(`http://localhost:5055/api/tasks/${id}`, {
    method: "PUT"
  })
  .then(() => {
    setTasks(tasks.map(t => 
      t.id === id ? { ...t, isCompleted: !t.isCompleted } : t
    ));
  });
};

  const editTask = (id, newTitle) => {
    fetch(`http://localhost:5055/api/tasks/edit/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title: newTitle })
    })
    .then(() => {
      setTasks(tasks.map(t =>
        t.id === id ? { ...t, title: newTitle } : t
      ));
    });
  };

  return (
  <div className="container">
    <h1>Lista de tareas</h1>

    <div className="input-group">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nueva tarea"
      />
      <button onClick={addTask}>Agregar</button>
    </div>

    <ul>
  {tasks.map(task => (
    <li key={task.id}>
      
      <span className={task.isCompleted ? "completed" : ""}>
        {task.title}
      </span>

      <button onClick={() => toggleTask(task.id)}>
        {task.isCompleted ? "Desmarcar" : "Completar"}
      </button>

      <button onClick={() => deleteTask(task.id)}>
        🗑
      </button>

      <button onClick={() => {
        const newTitle = prompt("Nuevo nombre:");
        if (newTitle) editTask(task.id, newTitle);
      }}>
        ✏️
      </button>

    </li>
  ))}
  </ul>
  </div>
  );
}
export default App;