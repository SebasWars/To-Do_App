import { useEffect, useState } from "react";
import type { task } from "../types";
import "../App.css";
import CreateTask from "./CreateNewTask";
import Header from "./Header";
import TaskItem from "./TaskItem";

function App() {
  const [show, setShow] = useState(false);
  const [taskList, setTaskList] = useState<task[]>([]);

  useEffect(()=> {
    console.log(taskList)
  },[taskList])
  
  return (
    <div className={`to_do_container ${show ? 'active' : ''} `}>
      <Header state={show} setState={setShow} />
      <CreateTask state={show} setState={setShow} setTaskList={setTaskList}/>
      <TaskItem taskList={taskList} setTaskList={setTaskList}/>
    </div>
  );
}

export default App;
