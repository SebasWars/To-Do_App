import type { task } from "../types";

const TaskItem = ({ taskList, setTaskList }: { taskList: task[], setTaskList: React.Dispatch<React.SetStateAction<task[]>>; }) => {

    const removeTask = (id : string) => {
        setTaskList(prev => prev.filter(task => task.id !== id))
    }

  return (
    <div className="task_list_container">
      {taskList.map((item) => {
        const { task, id, description, date, priority } = item;
        return (
          <div className="task_container flex flex-col">
            <div className="title">
              <h1>{task}</h1>
              <p>{description}</p>
            </div>
            <div className="task_body flex justify-between items-center">
              <div className="info flex">
                <h2>{date}</h2>
                <p>{priority}</p>
              </div>
              <button onClick={() => removeTask(id)} className="remove_task_btn">
                <i className="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TaskItem;
