# Todo Frontend

React and TypeScript frontend built with Vite. The API base URL is read from `VITE_BED_URL`.

## Run locally

```sh
npm ci
cp .env.sample .env
npm run dev
```

Vite serves the app at <http://localhost:5173>. Set `VITE_BED_URL` to the backend URL reachable from the browser, typically `http://localhost:3000` for this project.

## Run in development with Docker Compose

From the repository root:

```sh
docker compose -f docker-compose.dev.yml up --build -d
```

The app is served at <http://localhost:5173> with hot reload. See the root [README](../README.md) for backend and MongoDB details.

## Build a production image

`VITE_BED_URL` is embedded in the bundle at image build time. Set it to the public API URL that users' browsers can reach:

```sh
docker build \
  --build-arg VITE_BED_URL=https://api.example.com \
  -t todo-frontend .
docker run --rm -p 5173:80 --name todo-frontend todo-frontend
```

Open <http://localhost:5173>. The API must allow the deployed frontend origin through CORS. The URL is public and must not include credentials or secrets. For the coordinated AWS and GHCR deployment steps, see the root [README](../README.md).
