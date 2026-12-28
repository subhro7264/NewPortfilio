# Subhro Hazra — 3D MERN Stack Developer Portfolio

Interactive 4-zone 3D developer portfolio built with React 19, Vite, Tailwind CSS v4, Three.js, Node.js, Express, and MongoDB.

## Run Frontend (Vite + Tailwind CSS v4)

    cd client
    npm install
    npm run dev

The frontend automatically falls back to local project data if the backend is not running yet.

## Run Backend (Express + MongoDB)

    cd server
    npm install
    cp .env.example .env
    # Add your MONGO_URI inside server/.env
    node seed.js
    npm run dev
