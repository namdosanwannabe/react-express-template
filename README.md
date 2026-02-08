# Full-Stack Web Application

A modern full-stack web application built with React (Vite), Express.js, and MySQL.

## 📋 Table of Contents

- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Running the Application](#-running-the-application)
- [API Endpoints](#-api-endpoints)
- [File Structure](#-file-structure)

## 🛠 Tech Stack

### Frontend

- **React 18** with TypeScript
- **Vite** - Next generation build tool
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **Axios** - Promise-based HTTP client

### Backend

- **Node.js** with Express.js
- **MySQL 2** - MySQL database driver
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management
- **Nodemon** - Development auto-reload

### Database

- **MySQL** - Relational database

## 📁 Project Structure

```
project-root/
├── frontend/                 # React Vite application
│   ├── src/
│   │   ├── api/
│   │   │   └── apiClient.ts
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.tsx
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── index.css
│
└── server/                   # Express.js backend
    ├── src/
    │   ├── config/
    │   │   └── database.ts
    │   ├── controllers/
    │   │   └── userController.ts
    │   ├── routes/
    │   │   └── userRoutes.ts
    │   ├── middleware/
    │   │   └── logger.js
    │   ├── app.js
    │   └── server.js
    ├── .env
    ├── package.json
    └── .env.example
```

## 📦 Prerequisites

Ensure you have the following installed on your system:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MySQL Server** (v5.7 or higher) - [Download](https://www.mysql.com/)

## 🚀 Installation

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Additional setup for shadcn/ui
npm install axios
npm install tailwindcss @tailwindcss/vite
npm install -D @types/node
npx shadcn@latest init
```

### Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Install development dependencies
npm install -D nodemon
```

## ⚙️ Configuration

### Frontend Configuration

Create a `.env` file in the `frontend` directory (optional):

```env
VITE_API_BASE_URL=http://localhost:5000
```

The API client will default to `http://localhost:5000` if not specified.

### Backend Configuration

Create a `.env` file in the `server` directory with the following variables:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=your_database_name
DB_PORT=3306
NODE_ENV=development
```

**⚠️ Security Note:** Never commit the `.env` file to version control. Use `.env.example` as a template.

Create a `.env.example` file:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=db_name
DB_PORT=3306
NODE_ENV=development
```

### TypeScript Configuration

**tsconfig.json** (add path aliases):

```json
{
    "compilerOptions": {
        "baseUrl": ".",
        "paths": {
            "@/*": ["./src/*"]
        }
    }
}
```

**tsconfig.app.json**:

```json
{
    "compilerOptions": {
        "baseUrl": ".",
        "paths": {
            "@/*": ["./src/*"]
        }
    }
}
```

**vite.config.ts**:

```typescript
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
});
```

## 🎯 Running the Application

### Start Backend Server

```bash
cd server
npm run dev
```

The server will run on `http://localhost:5000`

Output:

```
Server running at http://localhost:5000
MySQL connected successfully
```

### Start Frontend Application

In a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🔌 API Endpoints

### Health Check

- **GET** `/api/test` - Test endpoint to verify server is running
    - Response: `{ status: "OK" }`

### Users

- **GET** `/api/user/` - Retrieve all users
    - Response: `{ data: [...] }`

## 📝 Axios Configuration

The API client is configured in `src/api/apiClient.ts`:

```typescript
export const BASE_URL =
    import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000";

export const apiClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});
```

**Usage in React components:**

```typescript
import { apiClient } from "@/api/apiClient";

const response = await apiClient.get("/user");
```

## 🗄️ Database Setup

### Create Database

```sql
CREATE DATABASE your_database_name;
USE your_database_name;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Update the `DB_NAME` in your `.env` file accordingly.

## 🛡️ Middleware

### Logger Middleware

Logs incoming requests for debugging and monitoring purposes.

### CORS Configuration

Frontend URL is restricted to `http://localhost:5173` in development. Update the `origin` in `app.js` for production.

## 📖 Development Tips

- Use TypeScript for type safety
- Follow REST conventions for API endpoints
- Keep controllers focused on business logic
- Use environment variables for sensitive data
- Organize components by feature in the frontend

## 🔒 Security Best Practices

- Never commit `.env` files
- Use environment variables for sensitive data
- Validate and sanitize user inputs on backend
- Implement authentication before production
- Use HTTPS in production
- Keep dependencies updated

## 🐛 Troubleshooting

### MySQL Connection Error

- Verify MySQL server is running
- Check database credentials in `.env`
- Ensure the database exists
- Verify the correct port (default: 3306)

### CORS Error

- Check that frontend origin matches in `app.js`
- Verify backend is running on the correct port

### Module Not Found Error

- Run `npm install` in both frontend and server directories
- Clear node_modules and reinstall if issues persist

## 📦 Scripts

### Frontend

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Backend

```bash
npm run dev      # Start with nodemon (auto-reload)
```

## 🚀 Deployment

For production deployment:

1. Build the frontend: `npm run build`
2. Serve the `dist` folder from your backend
3. Update environment variables for production
4. Use a production database
5. Enable HTTPS
6. Configure proper CORS origins
