import { useContext } from "react";
import { TodoContext } from "../contexts/TodoContext";

const TodoList = () => {
  const { todos, deleteTodo } = useContext(TodoContext);

  return (
    <>
      {todos.map((todo, index) => (
        <div key={index}>
          <span>{todo.title}</span>
          <strong>{todo.priority}</strong>
          <button onClick={()=>deleteTodo(index)}>Delete</button>
        </div>
      ))}
    </>
  );
};

export default TodoList;
