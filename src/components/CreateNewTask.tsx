import type { task } from "../types";
import React, { useState } from "react";

const CreateTask = ({
  state,
  setState,
  setTaskList,
}: {
  state: boolean;
  setState: React.Dispatch<boolean>;
  setTaskList: React.Dispatch<React.SetStateAction<task[]>>;
}) => {
  
  const [taskData, setTaskData] = useState<task>({
    task: "",
    id: crypto.randomUUID(),
    description: "",
    date: "",
    priority: "",
    complete: false,
  });

  const inputHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTaskData((prev) => ({ ...prev, [name]: value }));
  };

  const changePriority = (priority: "High" | "Medium" | "Low") => {
    setTaskData((prev) => ({ ...prev, priority }));
  };

  const updateTaskList = () => {
    if (!taskData.task || !taskData.date || !taskData.priority) return;
    setTaskList((prev) => [...prev, taskData]);
    setState(false);
    clearInputs();
  };

  const clearInputs = () => {
    setTaskData({
      task: "",
      id: crypto.randomUUID(),
      description: "",
      date: "",
      priority: "",
      complete: false,
    });
  };

  return (
    <div className={`taskSection ${state ? "show" : ""} flex flex-col`}>
      <div className="title flex justify-between items-center">
        <h1>New Task</h1>
        <button
          onClick={() => setState(false)}
          className="close_task_section flex items-center justify-center"
        >
          <i className="fa-solid fa-plus"></i>
        </button>
      </div>
      <div className="inputs_section">
        <div className="task_inputs flex flex-col">
          <label htmlFor="task">Tile</label>
          <input
            name="task"
            id="task"
            value={taskData.task}
            onChange={inputHandler}
            type="text"
          />
          <label htmlFor="description">Description</label>
          <input
            name="description"
            id="description"
            value={taskData.description}
            onChange={inputHandler}
            type="text"
            placeholder="Optional"
          />
          <label htmlFor="date">Date</label>
          <input
            name="date"
            id="date"
            value={taskData.date}
            onChange={inputHandler}
            type="date"
          />
        </div>

        <div className="priority flex justify-evenly">
          <button
            className={taskData.priority === "High" ? "active" : ""}
            onClick={() => changePriority("High")}
          >
            High
          </button>
          <button
            className={taskData.priority === "Medium" ? "active" : ""}
            onClick={() => changePriority("Medium")}
          >
            Medium
          </button>
          <button
            className={taskData.priority === "Low" ? "active" : ""}
            onClick={() => changePriority("Low")}
          >
            Low
          </button>
        </div>
      </div>
      <button onClick={updateTaskList} className="createTaskBtn">
        Add
      </button>
    </div>
  );
};

export default CreateTask;
