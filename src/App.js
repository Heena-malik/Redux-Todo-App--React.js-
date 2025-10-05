import React from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import Filter from "./components/Filters.js";

function App() {
  return (
    <div style={{ maxWidth: "500px", margin: "50px auto", textAlign: "center" }}>
      <h2>Redux Todo App (React.js)</h2>
      <AddTodo />
      <Filter />
      <TodoList />
    </div>
  );
}

export default App;
