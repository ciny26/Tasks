import { useContext, useState } from "react";
import { TaskContext } from "../Context/TaskProvider";
import "../styles/form.css";

export const Form = () => {
  const { addTask , setTaskList} = useContext(TaskContext);
  const [newTask, setNewTask] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();

    if (newTask.trim() === "") {
      return;
    }

    addTask({ desc: newTask });
    // setTaskList(prev=>[...prev , {newTask}])
    setNewTask("");
  };

  return (
    <form onSubmit={handleAddTask}>
      <h1>Enter a new Task</h1>
      <input
        type="text"
        name="todo"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />
      <button type="submit">Add Task</button>
    </form>
  );
};
