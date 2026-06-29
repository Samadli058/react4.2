import React, { useRef, useState } from "react";
import Todo from "./Todo";

export default function TodoMenu() {
    const [todos, setTodos] = useState([]);
    const [name, setName] = useState("");
    const [deleteId, setDeleteId] = useState(null);
    const [deleteName, setDeleteName] = useState("");

    const next = useRef(1);

    const handleNameChange = (e) => {
        setName(e.target.value);
    };

    const addTodo = () => {
        if (name === "") {
            return;
        }

        const newTodo = {
            id: next.current,
            name: name,
            completed: false,
        };

        setTodos([...todos, newTodo]);
        setName("");
        next.current += 1;
    };

    const openDelete = (id, name) => {
        setDeleteId(id);
        setDeleteName(name);
    };

    const deleteTodo = () => {
        const filteredTodos = todos.filter((t) => t.id !== deleteId);
        setTodos(filteredTodos);
        setDeleteId(null);
        setDeleteName("");
    };

    const closeDelete = () => {
        setDeleteId(null);
        setDeleteName("");
    };

    const completeTodo = (id) => {
        const newTodos = todos.map((t) => {
            if (t.id === id) {
                return {
                    ...t,
                    completed: !t.completed,
                };
            }

            return t;
        });

        setTodos(newTodos);
    };

    return (
        <div className="todo-page">
            <div className="left-side">
                <h1>Todo List</h1>

                <section className="todo-input">
                    <input value={name} onChange={handleNameChange} />
                    <button onClick={addTodo}>Add</button>
                </section>

                <ul>
                    {todos.map((t) => (
                        <Todo
                            key={t.id}
                            todo={t}
                            openDelete={openDelete}
                            completeTodo={completeTodo}
                        />
                    ))}
                </ul>
            </div>

            <div className="right-side">
                <div className="stat-box">
                    <h2>Statistics</h2>
                    <p>Total Todos : {todos.length}</p>
                    <p>Completed Todos : {todos.filter((t) => t.completed).length}</p>
                    <p>Remaining Todos : {todos.filter((t) => !t.completed).length}</p>
                </div>

                {deleteId !== null && (
                    <div className="delete-box">
                        <h3>Delete {deleteName}?</h3>

                        <button className="yes-btn" onClick={deleteTodo}>
                            Yes
                        </button>

                        <button className="no-btn" onClick={closeDelete}>
                            No
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}