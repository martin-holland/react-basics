const todos = ["Buy milk", "Walk dog", "Study React", "Buy milk"];

function TodoList() {
  function handleClick(todo) {
    console.log("Clicked:", todo);
  }

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo} onClick={() => handleClick(todo)}>
          {todo}
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
