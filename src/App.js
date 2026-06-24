import { useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import "./index.css";

function App() {
  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([
    {
      id: 1,
      task: "Finish the Node.js assignment",
      description: "deadline until friday afternoon",
    },
    {
      id: 2,
      task: "Read a chapter",
      description: "Now, the physics of time",
    },
  ]);

  function handleTaskChange(event) {
    setTask(event.target.value);
  }

  function handleDescriptionChange(event) {
    setDescription(event.target.value);
  }

  function addTodo() {
    if (task.trim() === "") {
      return;
    }

    const newTodo = {
      id: Date.now(),
      task,
      description,
    };
    setTodos([...todos, newTodo]);
    setTask("");
    setDescription("");
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }
  return (
    <div className="App">
      <h1>New Task</h1>

      <AddTodo
        task={task}
        description={description}
        onTaskChange={handleTaskChange}
        onDescriptionChange={handleDescriptionChange}
        onAdd={addTodo}
      />

      <h1>My ToDo List</h1>

      <TodoList todos={todos} onDelete={deleteTodo} />
    </div>
  );
}

export default App;
