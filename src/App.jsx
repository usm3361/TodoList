import { useState } from "react";
import "./App.css";
import Form from "./components/Form/Form";
import TodoList from "./components/TodoList/TodoList";

function App() {
  const data = [
    { id: 1, title: "fgdfsbscvbf cxf", priority: "low" },
    { id: 2, title: "cfcxf", priority: "medium" },
    { id: 3, title: "efbdf", priority: "very-important" },
  ];

  const [todos, setTodos] = useState(data);

  return (
    <>
      <Form setTodos={setTodos}/>
      <TodoList todos={todos} />
    </>
  );
}

export default App;
