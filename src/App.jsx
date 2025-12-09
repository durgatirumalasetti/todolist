import { useEffect, useState } from "react";
import "./App.css";
import TaskItem from "./TaskItem";

function App() {
  const [newTask, setNewTask] = useState("");
  const [myTasks, setMyTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);

  // -------------------------
  // 1) Load data from localStorage (only once)
  // -------------------------
  useEffect(() => {
    const savedPending = JSON.parse(localStorage.getItem("pendingTasks"));
    const savedCompleted = JSON.parse(localStorage.getItem("completedTasks"));

  if (savedPending && savedPending.length > 0) {
  setMyTasks(savedPending);
   } else {
  setMyTasks([
    "Writing Notes",
    "Reading Book",
    "Attending an event",
    "Recording video",
    "Editing",
    "Releasing",
  ]);
}


    if (savedCompleted) setCompletedTasks(savedCompleted);
  }, []);

  // -------------------------
  // 2) Save PENDING tasks to localStorage
  // -------------------------
  useEffect(() => {
    if (myTasks.length > 0) {
      localStorage.setItem("pendingTasks", JSON.stringify(myTasks));
    }
  }, [myTasks]);

  // -------------------------
  // 3) Save COMPLETED tasks to localStorage
  // -------------------------
  useEffect(() => {
    if (completedTasks.length > 0) {
      localStorage.setItem("completedTasks", JSON.stringify(completedTasks));
    }
  }, [completedTasks]);

  // -------------------------
  // Handle input
  // -------------------------
  function handleInput(e) {
    setNewTask(e.target.value);
  }

  // -------------------------
  // Add New Task
  // -------------------------
  function addTask() {
    if (newTask.trim() === "") return;

    setMyTasks((prev) => [...prev, newTask]);
    setNewTask("");
  }

  // -------------------------
  // Delete task from both lists
  // -------------------------
  function deleteTask(taskName) {
    setMyTasks((prev) => prev.filter((t) => t !== taskName));
    setCompletedTasks((prev) => prev.filter((t) => t !== taskName));
  }

  // -------------------------
  // Complete Task
  // -------------------------
  function completeTask(taskName) {
    setMyTasks((prev) => prev.filter((t) => t !== taskName));
    setCompletedTasks((prev) => [...prev, taskName]);
  }

  return (
    <div className="main-body d-flex justify-content-center align-items-center">
      <div className="todo-list-mainDiv">
        <h3>MY TO DO LIST</h3>

        <div>
          <div className="todo-task-input-div">
            <div className="form-floating w-75">
              <input
                type="text"
                className="form-control"
                id="floatingInput"
                placeholder="Todo task"
                onChange={handleInput}
                value={newTask}
              />
              <label htmlFor="floatingInput">TODO TASK</label>
            </div>

            <button className="btn btn-primary" id="add-button" onClick={addTask}>
              +
            </button>
          </div>

          {/* Pending Tasks */}
          <h6>To be completed</h6>
          <ul className="tasks-list">
            {myTasks.map((task, index) => (
              <TaskItem
                taskName={task}
                key={index}
                deleteTask={deleteTask}
                completeTask={completeTask}
              />
            ))}
          </ul>

          {/* Completed Tasks */}
          <h6>Completed Tasks</h6>
          <ul className="tasks-list">
            {completedTasks.map((task, index) => (
              <TaskItem
                taskName={task}
                key={index}
                deleteTask={deleteTask}
                completeTask={completeTask}
              />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
