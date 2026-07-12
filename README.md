# SocketChat

SocketChat is a full-stack real-time group chat application that allows users to register, log in, send and receive messages instantly, and view previous chat history. Messages are stored in a MySQL database, and Socket.io enables real-time communication between connected users.

## Project Setup

1. Clone the repository.
2. Open the project in your code editor.
3. Install dependencies for both the backend and frontend.

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Run the Backend

```bash
cd backend
node src/server.js
```

The backend runs on:

```
http://localhost:5000
```

## Run the Frontend

```bash
cd frontend
npm run dev
```

The frontend runs on:

```
http://localhost:5173
```

## Environment Variables

Create a `.env` file inside the **backend** folder.

```env
PORT=5000
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=socketchat
DB_PORT=3306
```

## Design Decisions

- Built as a single group chat application.
- REST APIs are used for user login, registration, and loading previous messages.
- Socket.io is used for real-time messaging.
- Messages are stored in MySQL so they remain available after refreshing.

## Assumptions

- All logged-in users join the same chat room.
- Users register before logging in.
- MySQL is installed and running locally.
