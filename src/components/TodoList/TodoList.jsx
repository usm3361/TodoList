import { useTodosContext } from "../context/todoContext";

const TodoList = () => {
  const {todos} = useTodosContext()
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
