import {Router} from "express";
import {createTaskController, getAllTasksController, getTaskByIdController, updateTaskController, deleteTaskController} from "../controllers/task.controller.js"
import {validateTask} from "../Middleware/validateTask.middleware.js";
import {validateTaskQuery} from "../Middleware/query.validation.js";

const router = Router()

router.route("/").post(validateTask, createTaskController)
router.route("/").get(validateTaskQuery, getAllTasksController)
router.route("/:id").get( getTaskByIdController)
router.route("/:id").put(validateTask, updateTaskController)
router.route("/:id").delete(deleteTaskController)

export {router as taskRouter}