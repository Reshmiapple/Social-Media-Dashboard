Social Media Dashboard

A full-stack social media analytics dashboard built with React, Node.js, MongoDB, and Socket.IO for real-time updates. Users can view engagement metrics like followers, posts, reach, and engagement rate through interactive charts.

📂 Project Structure
social-media-dashboard/
├── client/                  # Frontend (React)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   └── StatsCard.jsx
│   │   ├── api/
│   │   └── App.jsx
│   ├── package.json
│   └── .env
├── server/                  # Backend (Node.js + Express + MongoDB)
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── sockets/
│   │   └── index.js
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── README.md

** Technologies Used

Frontend: React, Material UI, Chart.js, react-chartjs-2

Backend: Node.js, Express, MongoDB, Mongoose

Authentication: JWT (JSON Web Tokens), bcryptjs

Real-time updates: Socket.IO

Others: dotenv, cors

** Features

User authentication (register/login) with JWT and password hashing

Interactive charts showing social media metrics

Real-time updates with Socket.IO

Responsive UI using Material UI Grid system

Modular, scalable folder structure

Installation
1. Clone the repository
git clone <your-repo-url>
cd social-media-dashboard

2. Backend Setup
cd server
npm install


Create a .env file:

PORT=5000
MONGO_URI=<your_mongodb_connection_string>
JWT_SECRET=supersecretkey


Start backend:

npx nodemon server.js

3. Frontend Setup
cd ../client
npm install


Start frontend:

npm start


The app runs on http://localhost:3000
 (or another port if 3000 is busy).

** How It Works

Frontend fetches dashboard data from the backend API.

Charts display metrics like followers, engagement, posts, and reach.

Socket.IO enables real-time updates across connected clients.

JWT tokens secure API endpoints for authenticated users.

* Security

Passwords are hashed using bcryptjs before storage.

JWT tokens are used for stateless authentication.

Environment variables protect sensitive data.

* Future Improvements

Role-based access and admin dashboard

Account settings and profile management

Deployment with Docker and cloud hosting

Persistent analytics storage

Enhanced error handling and logging

* Contact

Developed by [Reshmi Yernagula]
Email: reshmiyernagula26.com

GitHub: [https://github.com/your-github](https://github.com/Reshmiapple/Social-Media-Dashboard)
