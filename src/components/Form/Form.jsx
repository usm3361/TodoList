import { useContext, useRef, useState } from "react";
import { TodoContext } from "../contexts/TodoContext";

const Form = () => {
  const [todo, setTodo] = useState({});

  const inputRef = useRef();

  const { addTodo } = useContext(TodoContext);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setTodo((prev) => ({ ...prev, [name]: value }));
  };

  const clearInput = (e) => {
    e.preventDefault();
    inputRef.current.value = "";
  };

  return (
    <div className="form">
      <h1>Add a New Todo</h1>
      <form action="">
        <label htmlFor="todo">Title</label>
        <input
          onChange={handleChange}
          type="text"
          name="title"
          placeholder="What to yo need to do?"
          ref={inputRef}
        />

        <label htmlFor="">Priority</label>
        <select onChange={handleChange} name="priority" id="">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="very-important">Very important</option>
        </select>
        <button
          onClick={(e) => {
            e.preventDefault();
            addTodo(todo)
          }}
        >
          Save Todo
        </button>
        <button onClick={clearInput}>Clear</button>
      </form>
    </div>
  );
};

export default Form;
