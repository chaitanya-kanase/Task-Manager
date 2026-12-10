import { PAGINATION } from "../constants.js";
import { ApiError } from "../utils/ApiError.js";

const validateTaskQuery = (req, res, next) => {

    const { page, limit } = req.query;


    if (page !== undefined && typeof page !== "string") {
        throw new ApiError(400, "Invalid page number");
    }

    if (limit !== undefined && typeof limit !== "string") {
        throw new ApiError(400, "Invalid limit number");
    }

    const pageNum = page === undefined
        ? PAGINATION.DEFAULT_PAGE
        : Number(page);

    const limitNum = limit === undefined
        ? PAGINATION.DEFAULT_LIMIT
        : Number(limit);


    if (!Number.isSafeInteger(pageNum) || pageNum < 1) {
        throw new ApiError(400, "Invalid page number");
    }

    if (
        !Number.isSafeInteger(limitNum) ||
        limitNum < 1 ||
        limitNum > PAGINATION.MAX_LIMIT
    ) {
        throw new ApiError(400, "Invalid limit number");
    }


    req.pagination = {
        page: pageNum,
        limit: limitNum
    };

    next();
};

export { validateTaskQuery };