import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

export default function AddForm() {
  const [task, setTask] = useState("");
  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();

    if (task.trim() === "") return;

    console.log(task);
    dispatch(addTodo(task));

    setTask(""); // Clear input after submit
  };

  return (
    <div className="todo-container">
      <form className="todo-form" onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Enter Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button type="submit">Add</button>
      </form>
    </div>
  );
}