
// app.js
import express from "express"
import cors from "cors";
import connectDb from "./db.js"
import router from "./routers/tasksRouter.js";
const app = express()


app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/tasks" , router)


app.listen("5000" , async ()=>{
await connectDb()
    console.log("I am listening")
})


