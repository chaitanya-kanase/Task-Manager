import { PAGINATION, TASK_LIMITS, TASK_STATUS, SORT_FIELDS, SORT_ORDER } from "../constants.js";
import { ApiError } from "../utils/ApiError.js";


const validateTaskQuery = (req, res, next) => {

    const { page, limit, status, search, sortBy, order } = req.query;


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

    if (status !== undefined && !Object.values(TASK_STATUS).includes(status)) {
        throw new ApiError(400, 'Invalid task status');
    }

    if (search !== undefined && (typeof search !== "string" || search.trim() === "")) {
        throw new ApiError(400, "Invalid search query");
    }

    

    if (sortBy !== undefined && typeof sortBy !== "string" && !Object.values(SORT_FIELDS).includes(sortBy)) {
        throw new ApiError(400, "Invalid sort by parameter");
    }

    if (order !== undefined && !Object.values(SORT_ORDER).includes(order)) {
        throw new ApiError(400, "Invalid order parameter");
    }


    req.pagination = {
        page: pageNum,
        limit: limitNum
    };

    req.filters = {
        status: status || null,
        search: search || null,
        sortBy: sortBy ?? SORT_FIELDS[0],
        order: order ?? SORT_ORDER.DESC
    }

    next();
};

export { validateTaskQuery };