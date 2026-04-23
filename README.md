# Full Stack Todo App

React + Node.js + Express + MongoDB

## Setup

### 1. Install server dependencies
```bash
cd server
npm install
```

### 2. Install client dependencies
```bash
cd client
npm install
```

### 3. Configure environment
The `server/.env` file is already set up for local MongoDB:
```
MONGO_URI=mongodb://localhost:27017/todoapp
PORT=5000
```

### 4. Start MongoDB
```bash
brew services start mongodb-community
```

### 5. Run the app (two terminals)

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```

Open http://localhost:5173

## API Endpoints

| Method | Endpoint          | Description     |
|--------|-------------------|-----------------|
| GET    | /api/todos        | Get all todos   |
| POST   | /api/todos        | Create todo     |
| PUT    | /api/todos/:id    | Update todo     |
| DELETE | /api/todos/:id    | Delete todo     |
