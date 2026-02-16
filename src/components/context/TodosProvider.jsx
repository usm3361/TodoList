import { useRef, useState } from "react";
import { TodosContext } from "./todoContext";

export default function TodosProvider({ children }) {
  const data = [
    { id: 1, title: "fgdfsbscvbf cxf", priority: "low" },
    { id: 2, title: "cfcxf", priority: "medium" },
    { id: 3, title: "efbdf", priority: "very-important" },
  ];

  const [todos, setTodos] = useState(data);
  const [todo, setTodo] = useState({});

  const inputRef = useRef();

  const addTodo = (e) => {
    e.preventDefault();
    setTodos((prev) => [...prev, todo]);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setTodo((prev) => ({ ...prev, [name]: value }));
    console.log(todo);
  };

  const clearInput = (e) => {
    e.preventDefault();
    inputRef.current.value = "";
  };
  const value = {
    todos,
    setTodos,
    handleChange,
    clearInput,
    addTodo,
    inputRef,
  };

  return (
    <TodosContext.Provider value={value}>{children}</TodosContext.Provider>
  );
}
