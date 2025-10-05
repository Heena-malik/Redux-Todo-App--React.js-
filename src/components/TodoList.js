import React from "react";
import { connect } from "react-redux";
import { toggleTodo } from "../actions";

const TodoList = ({ todos, dispatch }) => (
  <ul style={{ listStyle: "none", padding: 0 }}>
    {todos.map((todo, index) => (
      <li
        key={index}
        onClick={() => dispatch(toggleTodo(index))}
        style={{
          padding: "8px",
          borderBottom: "1px solid #ccc",
          cursor: "pointer",
          textDecoration: todo.completed ? "line-through" : "none",
          color: todo.completed ? "gray" : "black",
        }}
      >
        {todo.text}
      </li>
    ))}
  </ul>
);

const mapStateToProps = (state) => {
  const { todos, visibilityFilter } = state;
  if (visibilityFilter === "SHOW_COMPLETED") {
    return { todos: todos.filter((t) => t.completed) };
  }
  if (visibilityFilter === "SHOW_ACTIVE") {
    return { todos: todos.filter((t) => !t.completed) };
  }
  return { todos };
};

export default connect(mapStateToProps)(TodoList);
