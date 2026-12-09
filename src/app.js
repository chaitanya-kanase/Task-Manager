import express from 'express';
import cors from 'cors';
import { taskRouter } from './routes/task.routes.js';
import { errorHandler, notFoundHandler } from './Middleware/error.middleware.js';

const app = express();
app.use(cors({
    origin:process.env.CORS_ORIGIN,
    Credentials:true
}));

app.use(express.json());
app.use('/tasks', taskRouter);
app.use(notFoundHandler);
app.use(errorHandler);

app.use(express.urlencoded({ extended: true }));





export {app};