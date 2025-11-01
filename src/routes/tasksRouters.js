import express from "express"
const router = express.Router()
import {
    getTasks,
    createTasks,
    putTasks,
    deleteTasks

} from "../controller/routesController.js"

router.get('/', getTasks)

router.post('/',createTasks)

router.put('/:id',putTasks )

router.delete('/:id',deleteTasks)



export default router  