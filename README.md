# To Do List

A modern, full-stack todo list application built with React, TypeScript, and Express. Stay organized and get things done with an intuitive interface and seamless user experience.

## Installation

1. Clone the repository
```shell
git clone <repository-url>
```

2. Install backend dependencies
```shell
cd backend
npm install
```

3. Install frontend dependencies
```shell
cd ../frontend
npm install
```

4. Set up environment variables

Create a `.env` file in the backend directory:
```
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

Create a `.env` file in the frontend directory:
```
VITE_API_BASE_URL=http://localhost:3000
```

## Running the Application

1. Start the backend server
```bash
cd backend
npm run dev
```

2. Start the frontend development server
```bash
cd frontend
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create a new todo |
| PUT | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |
