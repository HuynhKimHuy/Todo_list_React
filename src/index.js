import express, { json,Router } from "express"
import tasksRouters from './routes/tasksRouters.js'
import { conectDB } from "./config/db.js"
import cors from 'cors'
// dùng dotenv để ẩn đi link conect batabase
import dotenv from 'dotenv'
// gọi hàm 
dotenv.config()


// kết nối database
const port = process.env.PORT || 3000
conectDB()

const app = express()
app.use(express.json())
app.use(cors({
    origin:"*"
}))
app.use('/api',tasksRouters)
app.listen(port, () => {
  console.log(`sever đang chạy trên cổng ${port}`)
})

