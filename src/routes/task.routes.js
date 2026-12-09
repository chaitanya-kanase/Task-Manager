import Router from "express";
import {createTaskController, getAllTasksController, getTaskByIdController, updateTaskController, deleteTaskController} from "../controllers/task.controller.js"
import {validateTask} from "../Middleware/validateTask.middleware.js";

const router = Router()

router.route("/").post(validateTask, createTaskController)
router.route("/").get(getAllTasksController)
router.route("/:id").get(getTaskByIdController)
router.route("/:id").put(validateTask, updateTaskController)
router.route("/:id").delete(deleteTaskController)

export {router as taskRouter}