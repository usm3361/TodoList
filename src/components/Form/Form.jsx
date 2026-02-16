import { useState } from "react";

const Form = ({ setTodos }) => {
  const [todo, setTodo] = useState({});
  

  const addTodo = (e) => {
    e.preventDefault();
    setTodos((prev) => [...prev, todo]);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setTodo((prev) => ({ ...prev, [name]: value }));
    console.log(todo);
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
        />

        <label htmlFor="">Priority</label>
        <select onChange={handleChange} name="priority" id="">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="very-important">Very important</option>
        </select>
        <button onClick={addTodo}>Save Todo</button>
        <button onClick={ClearTitle}>Clear</button>
      </form>
    </div>
  );
};

export default Form;
