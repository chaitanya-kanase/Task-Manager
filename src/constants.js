export const TASK_STATUS = Object.freeze({
    PENDING: "pending",
    IN_PROGRESS: "in-progress",
    COMPLETED: "completed"
});

export const TASK_LIMITS = Object.freeze({
    MAX_TITLE_LENGTH: 100,
    MAX_DESCRIPTION_LENGTH: 1000
});

export const PAGINATION = Object.freeze({
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 10,
    MAX_LIMIT: 100
});

export const SORT_FIELDS = Object.freeze([
    "title",
    "createdAt",
    "updatedAt"
]);

export const SORT_ORDER = Object.freeze({
    ASC: "asc",
    DESC: "desc"
});

