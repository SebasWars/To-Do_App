import { useEffect, useState } from "react";
import type { task } from "../types";
import "../App.css";
import CreateTask from "./CreateNewTask";
import Header from "./Header";
import TaskItem from "./TaskItem";

const URL_USERS_DATA = "https://playground.4geeks.com/todo/users/Sebas";

function App() {
  const [show, setShow] = useState(false);
  const [taskList, setTaskList] = useState<task[]>([]);

  const fetchData = async (
    action: string,
    method: "GET" | "POST" | "PUT" | "DELETE",
    body: any
  ) => {
    const options: RequestInit = {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
    };
    if (method === "POST" || method === "PUT") {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(action, options);
    const data = await response.json();
    if(data.todos){
      setTaskList(data.todos);
    }

    if (method !== "GET") {
      await fetchData(URL_USERS_DATA, "GET", "");
    }
  };

  useEffect(() => {
    fetchData(URL_USERS_DATA, "GET", "");
  }, []);

  return (
    <div className={`to_do_container ${show ? "active" : ""} `}>
      <Header state={show} setState={setShow} />
      <CreateTask state={show} setState={setShow} fetchData={fetchData} />
      <TaskItem
        taskList={taskList}
        setTaskList={setTaskList}
        fetchData={fetchData}
        userUrl ={URL_USERS_DATA}
      />
    </div>
  );
}

export default App;
