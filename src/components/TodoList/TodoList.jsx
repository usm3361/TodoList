const TodoList = (props) => {
  const { todos } = props;
  return (
    <>
      {todos.map((todo,index) => (
        <div key={index}>
          <span>{todo.title}</span>
          <strong>{todo.priority}</strong>
          <button>Delete</button>
        </div>
      ))}
    </>
  );
};

export default TodoList;
