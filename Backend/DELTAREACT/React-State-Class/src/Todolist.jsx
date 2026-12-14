import { useState } from 'react'
import {v4 as uuidv4} from 'uuid';
export default function Todolist() {
    let [todos, setTodos] = useState([{task: "Sample Task", id: uuidv4(), isDone: false}]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
        if (newTodo.trim() !== "") {
            setTodos((prevTodos) => 
                [...prevTodos, {task: newTodo, id: uuidv4(), isDone: false}]);
            setNewTodo("");
        }
    };
    let updateNewTodo = (event) => {
        setNewTodo(event.target.value);
    };

    let deleteTask = (id) => {
        setTodos((prevTodos) => prevTodos.filter(todo => todo.id !== id));
    };

    let MarkAllasDone = ( ) => {
        setTodos((prevTodos) =>
            prevTodos.map((todo) => {
                return {
                    ...todo,
                    isDone: true,
                };
            } )
       ) ;  
    };

    let MarkAsDone = (id) => {
        setTodos((prevTodos) => 
            prevTodos.map((todo) => {
                if (todo.id === id) {
                    return {
                        ...todo,
                        isDone: true,
                    };
                } else {
                    return todo;
                }
            })
        );
    };
    return (
        <div>

            <input style={{ padding: '8px', marginRight: '8px', width: '300px' }} 
            type="text" 
            placeholder="Enter your task here" 
            value={newTodo} 
            onChange={updateNewTodo} />
            <button style={{ padding: '8px 16px', width: '100px' }} 
            onClick={addNewTask}>
                Add Task
            </button>
            &nbsp;&nbsp; &nbsp;&nbsp;
            <hr />

            <h1>Todo List</h1>
            <ul>
                {todos.map((todo, index) => (
                    <li key={todo.id}>
                        <span style={{ textDecoration: todo.isDone ? 'line-through' : 'none' }}>
                        {todo.task}
                        </span>
                        <button style={{ marginLeft: '8px', padding: '4px 8px' }} onClick={() => deleteTask(todo.id)}>
                            Delete
                        </button>
                        <button style={{ marginLeft: '8px', padding: '4px 8px' }} onClick={() => MarkAsDone(todo.id)}>
                            Mark as Done
                        </button>
                            </li>
                ))}
            </ul>
                
                <hr />
                <button style={{ padding: '8px 16px', width: '150px' }} onClick={ MarkAllasDone }>
                    Mark All as Done
                </button>
        </div>
    )
}