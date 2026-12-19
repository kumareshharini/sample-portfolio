# Personal Portfolio (Express + optional MongoDB)

## Quick start (no database needed)
1. Install Node.js 18+ from nodejs.org if you don't have it.
2. Unzip, open a terminal in the folder and run: `node server.js`
3. Open http://localhost:3000

Dependencies are already included. Projects and contact messages are saved in `data.json` next to the server.
Local admin key is `local-dev` (use it in the `x-admin-key` header below).

## Switching to MongoDB later
Run `npm install`, then create `.env` from `.env.example` with `MONGODB_URI` and `ADMIN_KEY`. The server uses MongoDB automatically when `MONGODB_URI` is set.

## Customise
- Replace "Your Name", the headline and the skills list in `public/index.html`.
- Colours and fonts are variables at the top of `public/style.css`.

## Manage projects (admin key required)
```
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" -H "x-admin-key: local-dev" \
  -d '{"title":"My App","description":"What it does","tech":["React","Node.js"],"liveUrl":"https://...","repoUrl":"https://github.com/..."}'
```
`PUT /api/projects/:id` edits and `DELETE /api/projects/:id` removes (same header).

## Deploy (Render, free tier)
1. Push this folder to GitHub.
2. On render.com: New > Web Service > pick the repo. Build command `npm install`, start command `npm start`.
3. Add environment variables `MONGODB_URI` and `ADMIN_KEY`.
4. In Atlas, under Network Access, allow access from anywhere (0.0.0.0/0) so Render can connect.

Heroku works the same way (it reads `npm start`). Netlify and Vercel host static sites or serverless functions, so this Express server needs a Node host like Render or Heroku.
