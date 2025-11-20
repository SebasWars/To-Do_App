import { useState } from "react";

interface CreateTaskProps {
  state: boolean;
  setState: React.Dispatch<React.SetStateAction<boolean>>;
  fetchData: (
    action: string,
    method: "GET" | "POST" | "PUT" | "DELETE",
    body?: any
  ) => Promise<void>;
}

const CreateTask = ({ state, setState, fetchData }: CreateTaskProps) => {

  const [task, setTask] = useState('');
  const CREATE_TODO = "https://playground.4geeks.com/todo/todos/Sebas";

  const HANDLE_INPUT_TASK = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTask(e.target.value);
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
            value={task}
            onChange={HANDLE_INPUT_TASK}
            id="task"
            type="text"
          />
        </div>
      </div>

      <button
        onClick={() => {
          setState(false)
          if(task === '') return;
          fetchData(CREATE_TODO, "POST", { label: task, is_done: false })
          setTask('')
        }}
        className="createTaskBtn"
      >
        Add
      </button>
    </div>
  );
};

export default CreateTask;
