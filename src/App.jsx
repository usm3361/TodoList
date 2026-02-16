import "./App.css";
import TodosProvider from "./components/context/todosProvider";
import Form from "./components/Form/Form";
import TodoList from "./components/TodoList/TodoList";


function App() {
  return (
    <TodosProvider>
      <Form />
      <TodoList />
    </TodosProvider>
  );
}

export default App;
