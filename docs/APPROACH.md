# Task Management REST API — Approach and Algorithm Report

**Author:** Chaitanya Dipak Kanase  
**Assignment:** Osumare Marketing Solutions — Backend Development

## 1. Objective

The objective is to build a lightweight RESTful API for managing tasks using Node.js and Express.js. The application supports creating, retrieving, updating and deleting tasks, together with request validation, centralized error handling, pagination, filtering, searching and sorting.

## 2. Architecture and design decisions

The application uses a modular layered architecture:

```text
Client (Postman)
       |
Express Router
       |
Request Validation Middleware (where applicable)
       |
Controller
       |
Service
       |
In-memory Task Array
```

Errors raised during request processing are forwarded to centralized error-handling middleware.

| Layer | Responsibility |
|---|---|
| Routes | Map HTTP methods and resource paths to handlers. |
| Middleware | Validate task data and collection query parameters; handle errors. |
| Controllers | Extract request data, call services and return HTTP responses. |
| Services | Implement task operations and collection processing. |
| Data store | Maintain the in-memory task array. |
| Utilities | Provide consistent API response and error objects. |
| Constants | Centralize supported task statuses and query configuration. |

Express provides routing and middleware support with minimal setup. Keeping service functions independent of Express request and response objects makes business logic easier to understand and test. The application uses synchronous array operations, so asynchronous wrappers are unnecessary for these operations.

## 3. Storage and task representation

A JavaScript array stores task objects in memory, as required by the assignment. Each task contains a server-generated UUID, title, description, status, creation timestamp and modification timestamp. ISO timestamps provide a consistent representation of dates.

The array is simple to initialize, iterate and paginate. No database or external storage service is needed. The trade-off is that data is lost on process restart and ID-based lookups require linear searches.

## 4. CRUD algorithms

### Create — POST /tasks

Validate the request, generate an ID and timestamps, construct a task with permitted fields, and append it to the array using `push()`. Return the created task with HTTP 201.

### Retrieve collection — GET /tasks

Validate query parameters, process filtering and searching, sort the matching tasks, calculate pagination metadata, and return the requested page with HTTP 200.

### Retrieve by ID — GET /tasks/:id

Use `find()` to locate the task whose ID matches the requested ID. Return the task with HTTP 200 or raise a 404 error if it does not exist.

### Update — PUT /tasks/:id

Validate the request body, retrieve the existing task, update permitted editable properties and refresh its modification timestamp. Preserve the original ID and creation timestamp. Return HTTP 200, or 404 if the task does not exist.

### Delete — DELETE /tasks/:id

Use `findIndex()` to locate the task. If the index is -1, raise a 404 error. Otherwise, remove the task using `splice()` and return the removed task with HTTP 200.

## 5. Filtering, searching, sorting and pagination

The collection retrieval pipeline is:

```text
Copy task array -> Filter by status -> Search title/description
                -> Sort matching tasks -> Paginate -> Return response
```

### Filtering and searching

Status filtering uses `filter()` with an equality comparison against the requested task status. Text searching compares lowercase task titles and descriptions with the lowercase search term using `includes()`. Both filters can be combined, so results satisfy the supplied status and text criteria.

### Sorting

The service sorts a copy of the collection rather than changing the order of the original task array. A comparator compares the selected field of two tasks. The comparison sign is reversed for descending order. Supported fields are title, creation timestamp and modification timestamp. Consistently formatted ISO timestamps can be compared lexicographically. Direct string comparisons are case-sensitive unless a case-insensitive comparator is explicitly used.

### Pagination

Pagination is applied after filtering and sorting so that page boundaries and total counts reflect the matching collection.

```text
startIndex = (page - 1) * limit
endIndex   = startIndex + limit
totalPages = ceil(totalTasks / limit)
```

The service uses `slice(startIndex, endIndex)` and returns the selected tasks together with total tasks, total pages, current page, page size and navigation flags. A request beyond the available pages returns an empty task array with HTTP 200.

The query validator supplies numeric defaults when parameters are omitted and rejects invalid page numbers, page sizes and unsupported filter or sorting values. The chosen default page is 1, default page size is 10, and maximum page size is 100.

## 6. Complexity analysis

Let n be the number of stored tasks, m the number matching the filters, and k the number returned on the requested page. Complexity assumes bounded task text lengths unless noted.

| Operation | Time | Auxiliary space |
|---|---|---|
| Create task (array append) | O(1) amortized | O(1) |
| Find by ID | O(n) | O(1) |
| Update by ID | O(n) | O(1) |
| Delete by ID | O(n) | O(1) |
| Copy collection | O(n) | O(n) |
| Status filtering | O(n) | O(n) |
| Text searching | O(n), with bounded text lengths | O(n), with bounded text lengths |
| Sort matching tasks | Typically O(m log m) | Implementation-dependent |
| Slice requested page | O(k) | O(k) |

The combined retrieval pipeline typically takes O(n + m log m + k) time for bounded text lengths. Array copies and filtered results require O(n) auxiliary space; sorting may use additional implementation-dependent workspace. Text search and title comparison also depend on the lengths of the strings involved. Stored task data itself requires O(n) space for bounded task sizes.

## 7. Validation and error handling

Task validation checks required title and description strings and permitted status values. Query validation checks pagination parameters, allowed status values, search input and supported sorting options. Invalid inputs raise HTTP 400 errors. Missing tasks and unknown routes return HTTP 404. Unexpected server errors return a generic HTTP 500 response without exposing stack traces.

Centralizing error responses avoids repeating error-handling logic in each controller. Server-generated fields are not directly assigned from arbitrary client input.

## 8. Testing approach

The API was manually tested using Postman, covering successful CRUD operations, invalid request bodies, missing tasks, unknown routes, pagination, filtering, searching, sorting and combined queries. The expected HTTP status and returned data should both be checked. Collection retrieval tests use multiple sample tasks to verify page boundaries, filtering and ordering.

## 9. Limitations and future improvements

- In-memory data is lost when the server restarts and is not shared across separate server processes.
- Linear ID searches and in-memory collection processing are suitable for a small assignment, but less efficient at larger scales.
- Pagination reduces response size, but filtering and sorting still process matching data in memory.
- Authentication and authorization are optional assignment features and are not implemented.
- A production version could use persistent storage, indexed queries, access control, automated integration tests and structured logging.

## 10. Conclusion

The design meets the assignment's core requirement of a simple in-memory REST API while extending collection retrieval through pagination, filtering, searching and sorting. The modular structure keeps HTTP handling, validation and business logic separate without introducing unnecessary infrastructure.
