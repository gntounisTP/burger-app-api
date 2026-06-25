# Burger App API

Simple Express API for authentication and ingredients.

## Requirements

- Node.js 18+
- npm

## Install

```bash
npm install
```

## Environment

Create a `.env` file in the project root.

Example:

```env
PORT=9100
JWT_SECRET=replace-with-a-long-random-secret
```

You can also copy values from `.env.example`.

## Run

Start the API:

```bash
npm start
```

Development (same command currently):

```bash
npm run dev
```

When running, you should see:

```text
Burger app API listening on port 9100
```

## API Endpoints

### 1) Get JWT token (valid for 10 minutes)

`POST /auth/token`

Alias:

`POST /login`

Sample request:

```bash
curl -X POST http://localhost:9100/auth/token \
  -H "Content-Type: application/json" \
  -d '{"username":"xm","password":"exercise"}'
```

Sample response:

```json
{
  "token": "<jwt>",
  "expiresIn": "10m"
}
```

### 2) Get ingredients (protected)

`GET /ingredients`

This endpoint requires a Bearer token in the `Authorization` header.

Sample request:

```bash
curl http://localhost:9100/ingredients \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Sample response:

```json
[
  {
    "id": 1,
    "name": "bacon",
    "src": "bacon.png"
  }
]
```

## Image Access

Ingredient images are served from:

`GET /img/<filename>`

Example:

```text
http://localhost:9100/img/bacon.png
```

Notes:

- Ingredients are generated from files inside the `img` folder.
- Bun images are excluded from `/ingredients` and should always be shown by the frontend:
  - `bun_bottom.png`
  - `bun_top.png`

## Vercel Deploy

This project includes a `vercel.json` config that:

- Deploys the Express app through `api/index.js`.
- Serves the `img` folder as static assets.
- Keeps image access available at `GET /img/<filename>` in production.

## Project Structure

```text
burger-app-api/
  controllers/
    authController.js
    ingredientsController.js
  middleware/
    authenticateToken.js
  img/
  server.js
  package.json
  .env.example
```

## Troubleshooting

- 401 on `/ingredients`: token is missing, invalid, or expired (10 minutes).
- Empty `/ingredients` array: verify `.png` files exist in the `img` folder.
- App not on expected port: verify `PORT` in `.env`.
