# CaterEase - Premium Catering Marketplace

CaterEase is a modern web application designed to connect event hosts with top-rated catering services. Built with a focus on ease of use, robust data handling, and a premium aesthetic.

## 🚀 Project Overview

The project is split into two main parts:
1. **Frontend**: A high-performance [Next.js](https://nextjs.org/) application with a sleek, responsive UI.
2. **Backend**: A scalable [Node.js/Express](https://expressjs.com/) API with MongoDB integration and a built-in JSON fallback for local development.

---

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)
- (Optional) [MongoDB](https://www.mongodb.com/try/download/community) for full database features.

---

### 📦 Backend Setup

1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the `backend` folder and add your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=your_mongodb_connection_string
   ```
   > [!TIP]
   > If you don't have MongoDB installed, you can leave `MONGODB_URI` empty. The backend will automatically fall back to using `data/caterers.json`.

4. **Seed the Database (Optional)**:
   If you are using MongoDB and want to populate it with initial data, run:
   ```bash
   npm run seed:import
   ```

5. **Start the Backend**:
   ```bash
   npm run dev
   ```

---

### 💻 Frontend Setup

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file in the `frontend` folder:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

4. **Start the Frontend**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Data Modes: JSON vs. MongoDB

This project features a **Dual-Data Mode** to ensure development is possible even without a database setup:

- **JSON Mode (Default)**: If no MongoDB connection string is provided or if the connection fails, CaterEase serves data directly from `backend/data/caterers.json`. This allows for immediate testing and prototyping.
- **MongoDB Mode**: When a valid connection string is provided, the backend seamlessly switches to using MongoDB for persistent storage, advanced filtering, and scalability.

Check the API response in your browser/Postman at `http://localhost:5000/api/caterers` to see the `source` field, which indicates the current data mode.

---
