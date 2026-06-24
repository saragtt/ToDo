import TodoItem from "./TodoItem";

function TodoList(props) {
  return (
    <div>
      {props.todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onDelete={props.onDelete} />
      ))}
    </div>
  );
}

export default TodoList;
