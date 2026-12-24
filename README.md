# Assignment 2 - Courses API

Name: Mazhit Nurasyl  
Group: SE-2535  
Last digit of student ID: 6  
Variant: 6 - Courses

## Installation and running

Requirements: Node.js 22 or newer (LTS) and npm.

Open the project folder (the folder with package.json) in VS Code.

```bash
npm install
npm start
```

Open http://localhost:3000 in a browser. Stop the server with Ctrl+C.

For development, use:

```bash
npm run dev
```

The dev command restarts the server when the source code changes. The default port is 3000. A different port can be set with the PORT environment variable.

## Endpoints

| Method | Path | Description | Success |
| --- | --- | --- | --- |
| GET | / | API info | 200 |
| GET | /api/courses | List all courses | 200 |
| GET | /api/courses?level=beginner | Filter by level (case-insensitive) | 200 |
| GET | /api/courses/:id | Find one course | 200 |
| POST | /api/courses | Create a course | 201 + Location |
| PUT | /api/courses/:id | Replace course fields | 200 |
| PATCH | /api/courses/:id | Change only sent fields | 200 |
| DELETE | /api/courses/:id | Delete a course | 204 |

For POST and PUT, title and level are required. Instructor and credits are optional. PATCH checks only the fields sent. The server creates the ID and timestamps.

Example JSON for POST:

```json
{
  "title": "JavaScript Basics",
  "level": "beginner",
  "instructor": "A. Lee",
  "credits": 5
}
```

Level must be beginner, intermediate or advanced. Credits must be an integer from 1 to 10. Unknown fields are ignored.

Invalid JSON or validation errors return 400. A missing record or unknown path returns 404. An unsupported method returns 405 and an Allow header. An unexpected server error returns 500 and a request ID.

## Architecture

Every request first goes through the request ID, logger and JSON parsing middleware. The router matches the method and path and uses validation middleware for POST, PUT and PATCH. The controller reads the request, calls the model and sends a JSON response. The model uses fs/promises to validate and store the courses in data/courses.json. Unknown routes and unexpected errors are handled by the last middleware functions.

## What Express replaced from Assignment 1

- http.createServer and manual server setup are replaced by express() and app.listen().
- Manual reading and parsing of the request body is replaced by express.json().
- Manual method and path checks are replaced by express.Router() and route methods.
- Manual URL parsing is replaced by req.params and req.query.
- Manual res.writeHead(), JSON.stringify() and res.end() for JSON responses are replaced by res.status().json() and res.set().
- Manual try/catch around async handlers is replaced by Express 5 async error forwarding and the centralized error handler.

## Postman testing

Import postman/assignment2.postman_collection.json into Postman. Start the server first, then run the collection from top to bottom. The Create record request saves an ID automatically for the Get one, Replace, Update and Delete requests. Delete removes the test record only. The collection also checks invalid JSON, validation errors, a missing record, an unsupported method and an unknown path.

Every completed response has an X-Request-Id header. The terminal logs the method, path, status and duration with the short request ID.

## AI usage

I used ChatGPT to help generate the initial Express project, README and Postman collection, and to test the API. I need to review the implementation and understand the code for the defense.
