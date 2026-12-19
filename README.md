# MERN Todo Application

A full-stack Todo application built using MongoDB, Express.js, React, Node.js, and TypeScript.

## Features

- Create new Todos
- Display all Todos
- Edit existing Todos
- Delete Todos
- Mark Todos as completed
- Real-time UI updates without page refresh

## Tech Stack

**Frontend**
- React
- TypeScript
- Vite
- Axios
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
mern-todo/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
│
└── frontend/
    ├── src/
    └── public/
```

## Installation

### Backend

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start backend:

```bash
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

Backend runs at `http://localhost:5000`.

## Author

Developed as a hands-on MERN Stack learning project.