# cloud-learning-user-frontend

React + Vite + TypeScript + Tailwind CSS user portal for the Cloud Learning SaaS project.

## Pages

- `/register` — Account registration
- `/login` — JWT login
- `/` — Responsive dashboard with summary stats and recent notifications
- `/profile` — View and update profile information
- `/notifications` — Paginated notification list with mark-as-read support
- `*` — Not Found page

## Environment Variables

Copy `.env.example` to `.env`:

| Variable | Description | Default |
|---|---|---|
| `VITE_API_BASE_URL` | Base URL for Main Backend API | `http://localhost:5000/api` |

> Never put secrets (database URIs, JWT secrets, service secrets) in `VITE_*` variables because Vite embeds them into client-side JavaScript bundles.

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

Runs on `http://localhost:5173`.

## Build & Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## Docker Build (Standalone)

For EC2 behind Nginx (`/api`):

```bash
docker build --build-arg VITE_API_BASE_URL=/api -t cloud-learning-user-frontend .
```

For local Docker Compose (`http://localhost:5000/api`):

```bash
docker build --build-arg VITE_API_BASE_URL=http://localhost:5000/api -t cloud-learning-user-frontend .
```

## Upload to GitHub

Create an empty repository named `cloud-learning-user-frontend` in GitHub first, then run:

```bash
cd user-frontend

git init
git add .
git commit -m "Initial commit: user frontend"
git branch -M main
git remote add origin <GITHUB_REPOSITORY_URL>
git push -u origin main
```
