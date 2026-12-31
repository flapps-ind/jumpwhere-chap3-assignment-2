# Basic Todo List

A full-stack todo list application built with React, Vite, Tailwind CSS, Express, and Node.js.

## Features

- Add a new todo
- View all todos
- Delete todos
- Loading and error messages
- REST API communication between the frontend and backend

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS

### Backend

- Node.js
- Express
- CORS

## Project Structure

```text
basic-todo-list/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       │   └── TodoTemp.jsx
│       ├── App.jsx
│       └── main.jsx
└── backend/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    └── server.js
```

## Prerequisites

- Node.js 18 or newer
- npm

## Installation

Clone the repository and install dependencies for both applications.

```powershell
cd basic-todo-list

cd backend
npm install

cd ..\frontend
npm install
```

## Running the Application

Start the backend:

```powershell
cd backend
npm run dev
```

The backend runs at `http://localhost:3000`.

In a separate terminal, start the frontend:

```powershell
cd frontend
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`.

## API Endpoints

The backend provides the following endpoints under `/api/todo`.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/todo/` | Get all todos |
| POST | `/api/todo/` | Create a todo |
| DELETE | `/api/todo/` | Delete a todo |

### Create a Todo

```json
POST /api/todo/
Content-Type: application/json

{
  "text": "Learn React"
}
```

### Delete a Todo

```json
DELETE /api/todo/
Content-Type: application/json

{
  "id": 1234567890
}
```

## Available Scripts

### Backend

```powershell
npm start       # Start the server
npm run dev     # Start the server with Nodemon
```

### Frontend

```powershell
npm run dev     # Start the development server
npm run build   # Create a production build
npm run lint    # Run ESLint
npm run preview # Preview the production build
```

## Data Storage

Todos are stored in memory on the backend. Restarting the backend server clears all todos.
