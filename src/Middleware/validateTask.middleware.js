import {ApiError} from '../utils/ApiError.js';

import { TASK_STATUS } from '../constants.js';

const validateTask = (req, res, next) => {
    if(!req.body || Object.keys(req.body).length === 0) {
        throw new ApiError(res, 400, 'Request body is required');
    }
    
    const { title, description, status } = req.body;

    if(typeof title !== 'string' || title.trim() === '') {
        throw new ApiError(res, 400, 'Title is required and must be a non-empty string');
    }
    if(typeof description !== 'string' || description.trim() === '') {
        throw new ApiError(res, 400, 'Description is required and must be a non-empty string');
    }
    if(status !== undefined && !Object.values(TASK_STATUS).includes(status)) {
        throw new ApiError(res, 400, 'Invalid task status');
    }


    next();
};

export {validateTask};