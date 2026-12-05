# MERN Todo

A todo app with a React and Vite frontend, an Express and Mongoose API, and MongoDB.

## Deploy to AWS EC2 (GHCR images)

The recommended production flow builds and publishes Docker images to GitHub Container Registry (GHCR), then deploys a selected commit SHA to EC2. The workflows are `.github/workflows/10-prod-ci-build.yml` and `.github/workflows/11-prod-cd-deploy.yml`.

### One-time setup

1. Create an EC2 Ubuntu host with Docker Engine and the Docker Compose plugin installed. Allow inbound traffic on the ports you serve (the default Compose setup uses `5173` for the app and `3000` for the API; normally put a TLS reverse proxy and domain in front of these).
2. On EC2, create `/home/ubuntu/todo-app-deploy`, copy `docker-compose.prod.yml` there, and create `/home/ubuntu/todo-app-deploy/backend/.env` with production values:

   ```env
   PORT=3000
   MONGO_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
   CLIENT_ORIGIN=https://app.example.com
   ```

   Use a reachable MongoDB service and the actual browser origin of the frontend. Keep credentials private.
3. Add these GitHub Actions repository secrets:
   - `SSH_HOST`: EC2 public IP or hostname.
   - `SSH_KEY`: private SSH key for the `ubuntu` account.
   - `GHCR_USERNAME`: GitHub account that can pull the images.
   - `GHCR_TOKEN`: a token with `read:packages` access to the images.
   - `VITE_BED_URL`: API URL users' browsers can reach, such as `https://api.example.com`.
4. Ensure the GHCR packages are visible to the EC2 pull credential, and that the repository owner/image names in `docker-compose.prod.yml` match the GitHub repository owner.

### Build and deploy

Push to `main` to run the CI workflow. After its lint and test jobs pass, it publishes frontend and backend images tagged with the full 40-character commit SHA. Open the Actions run summary and copy that SHA. Run **11 CD Deploy ( PROD )** with the SHA in its `image_tag` input. The CD workflow logs into GHCR, pulls those exact images, and updates the EC2 stack. The separate **01 Deploy to AWS EC2 ( PROD )** workflow builds from a source checkout on EC2 instead.

The CD workflow expects the EC2 files at `/home/ubuntu/todo-app-deploy/docker-compose.prod.yml` and `/home/ubuntu/todo-app-deploy/backend/.env`. It writes the selected tag to `.env` before running Compose. Check the deployment workflow log and `docker compose -f docker-compose.prod.yml ps` on EC2 for status.

### Alternative: build on EC2 from Git

Workflow `01-aws-deploy-prod.yml` is a separate, manually triggered deployment path. It expects the repository already cloned at `/home/ubuntu/todo-app`, plus Docker Compose and `backend/.env` configured there. Add `SSH_HOST` and `SSH_KEY` secrets, then run **01 Deploy to AWS EC2 ( PROD )** from the Actions tab. It checks out the tested commit and builds with the default `docker-compose.yml`.

## Run the full stack for development

Requirements: Docker and Docker Compose.

From the repository root:

```sh
docker compose -f docker-compose.dev.yml up --build -d
```

Open the app at <http://localhost:5173>, the API at <http://localhost:3000>, and Mongo Express at <http://localhost:8081>. MongoDB is available on port `27017` and persisted in a named Docker volume. Stop the stack with `docker compose -f docker-compose.dev.yml down`; add `-v` to also delete the development database volume.

## Run the production Compose stack locally

For a local production-style build, create `backend/.env` with `PORT`, `MONGO_URI`, and `CLIENT_ORIGIN`, then set the browser-facing API URL at build time:

```sh
VITE_BED_URL=http://localhost:3000 docker compose up -d --build
```

The app is at <http://localhost:5173> and the API at <http://localhost:3000>. `VITE_BED_URL` is embedded in the frontend bundle during build and must be a public, browser-reachable URL without secrets. Use `docker compose logs -f` to view logs and `docker compose down` to stop.

## Run without Docker

Install Node.js and npm, and have MongoDB running locally. In separate terminals:

```sh
cd backend
npm ci
cp .env.sample .env
npm run dev
```

```sh
cd frontend
npm ci
cp .env.sample .env
npm run dev
```

The API sample uses MongoDB at `mongodb://127.0.0.1:27017/todo_app`; the frontend sample points to `http://localhost:3000`.

## API

- `GET /api/health` reports API health.
- `GET`, `POST`, `PATCH`, and `DELETE /api/todos` manage todos. Update and delete routes take a todo ID, for example `/api/todos/:id`.
