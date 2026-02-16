
import { useTodosContext } from "../context/todoContext";

const Form = () => {
  const {handleChange,addTodo,clearInput,inputRef} = useTodosContext()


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
        <button onClick={addTodo}>Save Todo</button>
        <button onClick={clearInput}>Clear</button>
      </form>
    </div>
  );
};

export default Form;
