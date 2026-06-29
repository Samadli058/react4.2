import React from "react";

export default function Todo({ todo, openDelete, completeTodo }) {
    return (
        <li>
            <span className="check">{todo.completed ? "✓" : ""}</span>

            <span
                onDoubleClick={() => {
                    completeTodo(todo.id);
                }}
                style={{
                    textDecoration: todo.completed ? "line-through": "none",
                }}
            >
        {todo.name}
      </span>

            <button
                onClick={() => {
                    openDelete(todo.id, todo.name);
                }}
            >
                Remove
            </button>
        </li>
    );
}