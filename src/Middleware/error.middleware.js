import{ ApiError } from "../Utils/ApiError.js";

const errorHandler = (err, req, res, next) => {

    if (res.headersSent) {
        return next(err);
    }

    let statusCode = err.statusCode || err.status || 500;

    if (
        !Number.isInteger(statusCode) ||
        statusCode < 400 ||
        statusCode > 599
    ) {
        statusCode = 500;
    }

    let message = err.message || "Something went wrong";


    if (statusCode >= 500) {
        console.error(err);
        message = "Internal Server Error";
    }

    return res.status(statusCode).json({
        success: false,
        statusCode,
        message
    });
};

const notFoundHandler = (req, res, next) => {
    throw new ApiError(404, "Resource not found");
};

export { errorHandler, notFoundHandler };