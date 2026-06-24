function TodoItem(props) {
  return (
    <div className="todo-item">
      <h3>{props.todo.task}</h3>
      <p>{props.todo.description}</p>
      <button onClick={() => props.onDelete(props.todo.id)}>Done</button>
    </div>
  );
}

export default TodoItem;
