# Instagram Clone

**Auf Deutsch:** Eine Social-Media-Web-App im Stil von Instagram, die ich im Rahmen meiner Weiterbildung zum Webentwickler gebaut habe. Das Frontend nutzt React und TypeScript, das Backend Node.js mit Express, Sequelize und MySQL. Die Authentifizierung erfolgt mit JWT.

A full-stack social media web app. Users can register, publish posts with images, like and comment, follow other users and receive notifications.

## Features

- Registration and login with JWT authentication and bcrypt password hashing
- Create, edit and delete posts, with image upload (Cloudinary)
- Likes and comments
- Follow system with followers and following lists
- User search and user profiles with a post overview
- Notifications
- Profile editing (username, website, about, avatar)
- Emoji picker for posts and comments

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, React Router |
| Backend | Node.js, Express 5, TypeScript |
| Database | MySQL, Sequelize ORM, Sequelize migrations |
| Auth | JSON Web Tokens (jsonwebtoken), bcryptjs |
| Images | Cloudinary |

## Project structure

```
backend/
  src/
    db/          models, migrations, associations, connection
    middleware/  JWT authentication
    routes/      auth, posts, likes, comments, follow, notifications, search
    utils/       JWT and notification helpers
frontend/
  src/
    app/         router
    pages/       page components
    widgets/     sidebar, search panel, notification panel, footer
    features/    post actions
    shared/      API client, shared UI, config and utilities
```

## Getting started

Requirements: Node.js (current LTS) and a running MySQL server.

### 1. Backend

```bash
cd backend
npm install
```

Create a `.env` file based on `.env.example` and fill in your database credentials and a JWT secret. You can generate a secret with `openssl rand -hex 32`.

```bash
npm run db:create
npm run db:migrate
npm run dev
```

The API starts on the port from your `.env` (3000 by default). A health check is available at `GET /health`.

### 2. Frontend

```bash
cd frontend
npm install
```

Create a `.env` file based on `.env.example` and set `VITE_API_URL` to the backend URL, for example `http://localhost:3000`.

```bash
npm run dev
```

### Image uploads

Images are uploaded directly from the frontend to Cloudinary using an unsigned upload preset. To use your own Cloudinary account, adjust the cloud name and preset in `frontend/src/shared/api/uploadImage.ts`.

## API overview

Protected endpoints expect the header `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Log in and receive a token |
| GET | `/auth/me` | Get the current user |
| PATCH | `/auth/me` | Update the current user's profile |
| GET | `/posts` | List posts |
| POST | `/posts` | Create a post |
| GET | `/posts/:id` | Get a single post |
| PATCH | `/posts/:id` | Edit a post |
| DELETE | `/posts/:id` | Delete a post |
| GET | `/posts/:id/likes` | List likes of a post |
| POST | `/posts/:id/like` | Like a post |
| GET | `/posts/:id/comments` | List comments of a post |
| POST | `/posts/:id/comments` | Add a comment |
| DELETE | `/comments/:id` | Delete a comment |
| GET | `/users/search` | Search users |
| GET | `/users/:id` | Get a user profile |
| GET | `/users/:id/posts` | List a user's posts |
| POST | `/users/:id/follow` | Follow a user |
| GET | `/users/:id/followers` | List followers |
| GET | `/users/:id/following` | List followed users |
| GET | `/notifications` | List notifications |
| GET | `/health` | Health check |

## Possible improvements

- Automated tests for the API and the main UI components
- Stricter request validation (email format, password length)
- Deployment with a public demo

## Author

Nazar Tarnavskyi – [GitHub](https://github.com/TarnavskyiNazar)