import type { task } from "../types";

const TaskItem = ({
  taskList,
  fetchData,
  userUrl
}: {
  taskList: task[];
  setTaskList: React.Dispatch<React.SetStateAction<task[]>>;
  fetchData: (
    action: string,
    method: "GET" | "POST" | "PUT" | "DELETE",
    body?: any
  ) => Promise<void>;
  userUrl: string
}) => {

  return (
    <div className="task_list_container">
      {taskList.map((item) => {
        const { label, id } = item;
        return (
          <div
            key={`${label}-${id}`}
            className="task_container flex justify-between items-center"
          >
            <div className="title">
              <h1>{label}</h1>
            </div>
            <div className="task_body flex justify-center items-center">
              <button
                onClick={() => {
                  fetchData(userUrl, 'GET', '')
                  fetchData(`https://playground.4geeks.com/todo/todos/${id}`, 'DELETE', '')
                }}
                className="remove_task_btn"
              >
                <i className="fa-solid fa-trash"></i>
              </button>
              <button className="complete_task_btn">
                <i className="fa-solid fa-check"></i>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TaskItem;
