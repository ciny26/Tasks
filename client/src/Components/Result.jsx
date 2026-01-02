import React, { useContext, useState } from 'react'
import { TaskContext } from '../Context/TaskProvider'
import "../styles/result.css"

export const Result = () => {
  const {tasksList , setTaskList} = useContext(TaskContext)
  const [updatedText , setUpdatedText] = useState("") 
  const [updatedItemId , setUpdatedItemId] = useState(null)
  const deleteTask = async(taskId)=>{
    try {
      await fetch(`http://localhost:5000/tasks/${taskId}` ,{ 
      method : "DELETE"}
       
    )
    const updatedTasksList = tasksList.filter(task => task._id !== taskId)
    setTaskList(updatedTasksList)
    } catch (error) {
      throw new Error(error)
    }
  }


  const UpdateTask = (task)=>{
          setUpdatedItemId(task._id)
          setUpdatedText(task.desc)
    // const previousItem = updateBtn.
  }

  const confirmChange = async (id , updatedText)=>{
    console.log("Updating Task with ID:", id);
    console.log("New Description:", updatedText);
       
         try {
          const res = await fetch(`http://localhost:5000/tasks/${id}` , {
          method : "PUT",
           headers: {
          "Content-Type": "application/json"  // Set Content-Type header to application/json
        },
      body: JSON.stringify({desc : updatedText})
        })
        const updatedTaskList = tasksList.map((task)=>task._id === id ? {...task , desc:updatedText} : task)
        setTaskList(updatedTaskList)
        setUpdatedText("")
        setUpdatedItemId(null)
         } catch (error) {
          console.log(error)
         }
        
  }
    return (
    <div>
        <h1 className="title">Tasks List</h1>
        <div className="list">
 {tasksList.map((task)=>(<li key={task._id} className='task'>
            {updatedItemId === task._id ? <input type="text" name="" id="" value={updatedText} onChange={e=>{setUpdatedText(e.target.value)}}/>  : <div> {task.desc} </div> }
            <button onClick={()=>UpdateTask(task)}> ✏️</button>

            <button onClick={()=>deleteTask(task._id)}> 🗑</button>
             {updatedItemId === task._id && <button onClick={()=>confirmChange(updatedItemId, updatedText)}>Confirm change</button> }
        </li>))}
        </div>
       

    </div>
  )
}
