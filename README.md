# Food Delivery Admin Panel

This repository contains a simple admin panel for a food delivery application with a Node/Express backend and a React + Vite frontend.


Quick Start (development)
 1. install dependencies

PowerShell (run at repo root):

 -- Backend --
cd backend
npm install

 -- Frontend --
cd ..\frontend
npm install
# also install in the Vite subfolder if it has its own package.json
cd food-admin
npm install
```

2. Start backend (in a new terminal)

-- backend --
cd backend
npm run dev
# or for production: npm start

3. Start frontend (in a new terminal)

-- frontend --
cd frontend\food-admin
npm run dev

4. Open the admin UI

- Visit: `http://localhost:5173`


Environment variables
- Backend uses `.env` (via `dotenv`). Typical variables:
  - `PORT` — port for the API (default 5000)
  - `MONGO_URI` — MongoDB connection string
  
VITE_API_BASE=http://localhost:5000/api



