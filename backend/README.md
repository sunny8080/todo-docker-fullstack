# Todo Backend

Express and Mongoose API for the todo app.

## Run locally

Start MongoDB locally, then from this directory:

```sh
npm ci
cp .env.sample .env
npm run dev
```

The sample uses MongoDB at `mongodb://127.0.0.1:27017/todo_app`, API port `3000`, and frontend origin `http://localhost:5173`. The health endpoint is <http://localhost:3000/api/health>.

## Run in development with Docker Compose

From the repository root:

```sh
docker compose -f docker-compose.dev.yml up --build -d
```

Compose serves the API at <http://localhost:3000> and connects it to MongoDB at `mongodb://database:27017/todo_app`. The database uses a named volume. Stop the stack with `docker compose -f docker-compose.dev.yml down`; add `-v` to remove the volume.

## Production image

The production image runs `npm start` and excludes development dependencies. Supply `MONGO_URI`, `PORT=3000`, and `CLIENT_ORIGIN` at runtime; the image does not contain database credentials. To run it directly, create a private `.env.prod` file with those settings, then:

```sh
docker build -t todo-backend .
docker run --rm --name todo-backend \
  --env-file .env.prod \
  -p 3000:3000 \
  todo-backend
```

For AWS deployment instructions, including the GHCR image workflow and EC2 configuration, see the root [README](../README.md). The complete production Compose stack uses `backend/.env` for runtime configuration.

## API routes

- `GET /api/health` reports API health.
- `GET /api/todos` lists todos.
- `POST /api/todos` creates a todo.
- `PATCH /api/todos/:id` updates a todo.
- `DELETE /api/todos/:id` deletes a todo.
