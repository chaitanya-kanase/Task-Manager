import { createTask, getAllTasks, getTaskById, updateTask, deleteTask } from "../services/task.services.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"

const createTaskController = (req, res) => {
    const tskData = req.body

    const createdTask = createTask(tskData)

    return res.status(201).json(
        new ApiResponse(201, createdTask, "Task created successfully")
    )
}

const getAllTasksController = (req, res) => {
    const { page, limit } = req.pagination
    const { status, search, sortBy, order } = req.filters;

    const allTasks = getAllTasks(page, limit, status, search, sortBy, order)

    return res.status(200).json(
        new ApiResponse(200, allTasks, "Tasks retrieved successfully")
    )
}

const getTaskByIdController = (req, res) => {
    const taskId = req.params.id

    const task = getTaskById(taskId)

    return res.status(200).json(
        new ApiResponse(200, task, "Task retrieved successfully")
    )
}

const updateTaskController = (req, res) => {
    const taskId = req.params.id
    const taskData = req.body

    const updatedTask = updateTask(taskId, taskData)

    return res.status(200).json(
        new ApiResponse(200, updatedTask, "Task updated successfully")
    )
}

const deleteTaskController = (req, res) => {
    const taskId = req.params.id
    const deletedTask = deleteTask(taskId)

    return res.status(200).json(
        new ApiResponse(200, deletedTask, "Task deleted successfully")
    )
}

export { createTaskController, getAllTasksController, getTaskByIdController, updateTaskController, deleteTaskController }