import React, { createContext , useState } from 'react'
import { useEffect } from 'react'
export const TaskContext = createContext()


export const TaskProvider = ({children}) => {
  const [tasksList , setTaskList] = useState([])

  const addTask = async (newTask)=>{
      const res = await fetch("http://localhost:5000/tasks" , {
      method : "POST",
      headers: {
      "Content-Type": "application/json"
  },
      body: JSON.stringify(newTask) 
     });

     const data = await res.json()
     console.log(data)
    setTaskList(prev=>[...prev ,{_id: data.task._id , desc: data.task.desc} ])
     
  }

  useEffect(() => {
  const fetchTasks = async () => {
    try {
      const res = await fetch("http://localhost:5000/tasks");
      const tasks = await res.json();
      console.log(tasks)
      setTaskList(tasks); 
    } catch (error) {
      console.error(error);
    }
  };

  fetchTasks();
}, []);
  
  return (
    <TaskContext.Provider value = {{addTask , tasksList , setTaskList}}>{children}</TaskContext.Provider>
  )
}
