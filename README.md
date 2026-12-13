# To-Do List REST API

A REST API for a collaborative to-do list application, built with Node.js, Express, and MongoDB (Mongoose).

## Requirements

- Node.js (LTS version)
- MongoDB running locally, or a free MongoDB Atlas cluster

## Setup

1. Clone the repository and open the folder:

   ```bash
   git clone https://github.com/rijant379-bo/todo-api.git
   cd todo-api
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root by copying `.env.example`:

   ```
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/todo_db
   ```

   - **Local MongoDB:** use the value above. MongoDB must be running on your computer.
   - **MongoDB Atlas (cloud):** replace `MONGO_URI` with your connection string, for example `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/todo_db`.

   The `.env` file is listed in `.gitignore`, so your real credentials are never uploaded.

4. Start the server:

   ```bash
   node server.js
   ```

   You should see `MongoDB connected` and `Server running on port 3000`.

## Testing the endpoints

Open `api.http` in VS Code with the REST Client extension installed, then click **Send Request** above each request. A Postman collection can be built from the same requests.

| Operation | Method and path | Success code |
|---|---|---|
| Create a task | POST /api/tasks | 201 Created |
| Get all tasks | GET /api/tasks | 200 OK |
| Get completed tasks | GET /api/tasks?completed=true | 200 OK |
| Get one task | GET /api/tasks/:id | 200 OK |
| Update a task | PUT or PATCH /api/tasks/:id | 200 OK |
| Delete a task | DELETE /api/tasks/:id | 200 OK |

Invalid input returns 400, an unknown task ID returns 404, and unexpected failures return a generic 500 message without a stack trace.

## Project structure

```
config/        database connection
controllers/   logic for each endpoint
middleware/    not-found and global error handlers
models/        Mongoose Task schema
routes/        URL to controller mapping
server.js      application entry point
```