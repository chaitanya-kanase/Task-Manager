import {TASK_STATUS} from "../constants.js"
import { v4 as uuidv4 } from 'uuid';
import { tasks } from "../data/task_store.js"
import {ApiError} from "../utils/ApiError.js"

const createTask = (taskData) => {
    const { title, description, status } = taskData

    const timeStamp = new Date().toISOString()

    const task = {
        id: uuidv4(),
        title,
        description,
        status: status ?? TASK_STATUS.PENDING,
        createdAt: timeStamp,
        updatedAt: timeStamp
    }

    tasks.push(task)
    return task

}

const getAllTasks = () => {
    return [...tasks]
}

const getTaskById = (taskId) => {
    const task = tasks.find((task) => task.id === taskId)

    if (!task) {
        throw new ApiError(404, "Task not found");
    }
    return task;
}

const updateTask = (taskId, updatedData) => {
    const { title, description, status } = updatedData;

    const task = getTaskById(taskId);

    Object.assign(task, {
        title,
        description,
        status: status ?? TASK_STATUS.PENDING
    });

    task.updatedAt = new Date().toISOString();

    return task;
}

const deleteTask = (taskId) => {
    const taskIndex = tasks.findIndex(
        (task) => task.id === taskId
    );
    if (taskIndex === -1) {
        throw new ApiError(404, "Task not found");
    }
    const [deletedTask] = tasks.splice(taskIndex, 1)
    return deletedTask;
}


export { createTask, getAllTasks, getTaskById, updateTask, deleteTask }