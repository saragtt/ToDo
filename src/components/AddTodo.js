function AddTodo(props) {
  return (
    <div>
      <input
        type="text"
        value={props.task}
        onChange={props.onTaskChange}
        placeholder="Task"
      />

      <input
        type="text"
        value={props.description}
        onChange={props.onDescriptionChange}
        placeholder="Description"
      />

      <button onClick={props.onAdd}>Add</button>
    </div>
  );
}

export default AddTodo;
