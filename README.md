## Movie Site (MERN) — IMDb Data via OMDb API

This is a full-stack MERN application for browsing movies using IMDb data pulled via the OMDb API. It includes:
- Express + TypeScript backend with proxy endpoints to OMDb and MongoDB favorites
- React + Vite + TypeScript frontend
- Tailwind CSS for styling and Radix UI for accessible components

### Prerequisites
- Node.js 18+
- A MongoDB connection string (Atlas or local)
- An OMDb API key (free at `https://www.omdbapi.com/apikey.aspx`)

### Quick Start
1) Create environment files
- Copy `server/.env.example` to `server/.env` and set values
- Copy `client/.env.example` to `client/.env` and set the API base URL if needed

2) Install dependencies
```bash
cd "server"
npm install
cd ..
cd "client"
npm install
```

3) Run servers
```bash
# in one terminal
cd "server" && npm run dev

# in another terminal
cd "client" && npm run dev
```
- Backend starts at `http://localhost:4000`
- Frontend starts at `http://localhost:5173`

### Server Endpoints
- GET `/api/search?q=batman&page=1` — Search movies
- GET `/api/movie/:id` — Get details by IMDb ID
- GET `/api/favorites` — List favorites
- POST `/api/favorites` — Add favorite `{ imdbID, title, poster, year }`
- DELETE `/api/favorites/:id` — Remove favorite by its database id

### Notes
- OMDb API returns imdb data. Backend proxies outbound calls and hides your API key.
- Tailwind + Radix are set up for accessible, responsive UI.






