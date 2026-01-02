import mongoose from "mongoose"
import { ObjectId } from "mongodb"


function tasksCollection(){
    return  mongoose.connection.db.collection("tasks")}
//tasksController.js

export const getAllTasks = async (req , res)=>{
    const result = await tasksCollection().find().toArray()
    if(!result){
      return res.status(404).json("Not found")
    }
    
    res.status(200).json(result)
}

export const addTask = async (req , res )=>{
  const {desc} = req.body
  if(!desc){
    return res.status(400).json("empty request")
  }
  const result = await tasksCollection().insertOne({desc:desc})
  if (!result.insertedId) {
    return res.status(401).json("invalid data")
  } else {
    res.status(201).json({task: {_id:result.insertedId , desc:desc}})
  }

}
  

export const deleteTask = async(req , res)=>{
  const {taskId} = req.params
  if(!ObjectId.isValid(taskId)){
    return res.status(400).json("bad request")
  }

  const result = await tasksCollection().deleteOne({_id:new ObjectId(taskId)})

  if (result.deletedCount === 0) {
        return res.status(404).json({ msg: "Task not found" })
  }

  res.status(200).json({msg:"Deleted Succefully"})
}







export const UpdateTask = async (req, res) => {
  const { taskId } = req.params;
  const updatedTask = req.body;  // The updated task should come in the body
  
  const result = await tasksCollection().updateOne({_id: new ObjectId(taskId) } , {$set : {desc:updatedTask.desc}})
  
  if (!result) {
    res.status(400).json({msg : "can't update task "});
    
  }

  if (result.matchedCount === 0) {
        res.status(400).json({msg : "Task can't be found "});

  }
  // Simply log the information and send a response without updating the database
  res.status(200).json({
    msg: "Logging task update",
    taskId,
    updatedTask,
  });
};


