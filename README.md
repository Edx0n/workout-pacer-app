# Workout Pacer

![badge0](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white) ![badge1](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white) ![badge2](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white) ![badge3](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white) ![badge4](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)

Workout planner & logger — build routines from an exercise library, log sets/reps/weights per session, automatic personal-record detection per movement.

## Architecture

This is a fullstack monorepo:

- **`frontend/`** — React + Vite + Zustand (TypeScript)
- **`backend/`** — Node.js + Express (TypeScript)

Each side has its own README inside its folder with stack-specific instructions.

## Quick start

```bash
# 1. Start the API
cd backend
npm install && npm run dev

# 2. In a second terminal, start the web app
cd frontend
npm install && npm run dev
```

The frontend expects the backend to be running on its default port. Adjust `VITE_API_URL` (or the equivalent env variable in `frontend/`) if you change it.

## Project structure

```
workout-pacer-app/
├── backend/         # Node.js + Express (TypeScript)
├── frontend/        # React + Vite + Zustand (TypeScript)
└── README.md        # this file
```

## License

MIT

## Author

Built by [@Edx0n](https://github.com/Edx0n)
