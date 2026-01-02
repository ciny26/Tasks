// tasksRouter.js

import express from "express"
import {getAllTasks , addTask, deleteTask , UpdateTask} from "../controllers/tasksControllers.js"
const router = express.Router()

router.get("/" , getAllTasks)

router.post("/" , addTask)

router.delete("/:taskId" , deleteTask)

router.put("/:taskId" , UpdateTask)

export default router