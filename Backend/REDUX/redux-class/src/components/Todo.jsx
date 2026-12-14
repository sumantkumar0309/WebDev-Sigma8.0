import { useSelector } from "react-redux";
import AddForm from "./AddForm";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../features/todo/todoSlice";
import { markAsDone } from "../features/todo/todoSlice";

export default function Todo() {
    const { todos } = useSelector((state) => state.todos);
    console.log(todos);
    const dispatch = useDispatch();

    const clickHandler = (id) => {
        console.log(id);
        dispatch(deleteTodo(id));
    }

    const markAsDoneHandler = (id) => {
        console.log(id);
        dispatch(markAsDone(id));
    }

    return (
        <div className="todo-container">


            <h1>Todo App</h1>
            <AddForm />
            <ul className="todo-list">
                {todos.map((todo) => (
                    <li key={todo.id} className={`todo-item ${todo.done ? "done" : ""}`}>
                        {todo.task} &nbsp;
                        <button onClick={() => clickHandler(todo.id)} className="delete-btn">
                            Delete
                        </button> &nbsp;
                        <button onClick={() => markAsDoneHandler(todo.id)} className="done-btn">
                            Mark as done
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}