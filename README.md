# Task Management Platform (Full-Stack Assessment)

A lightweight, secure, ad-free Task Management API and Frontend built natively with **Next.js App Router**, **MongoDB**, and **Tailwind CSS**. It provides a fully functional, sleek layout for users to manage their daily tasks with full authentication.

##  Features
- **Frontend & Backend in One Repository:** Leveraging Next.js App Router API Route Handlers.
- **Robust Security:**
  - Passwords hashed via `bcryptjs`.
  - Secure JSON Web Tokens (`jsonwebtoken`) handling cross-user authorization.
  - Users are completely isolated; you can only query and view your own tasks.
- **Task Management (CRUD):**
  - Create tasks with a Priority & Due Date.
  - Toggle statuses dynamically (Todo, In-Progress, Done) directly on the interface.
  - Delete or Edit full task details.
- **Beautiful UI:**
  - Stunning modern design implemented using the brand new **Tailwind V4**.
  - Vibrant dashboard, animated form entries, glassmorphism authentication layouts.
  - Real-time `react-hot-toast` notifications.

##  Tech Stack
- **Framework:** Next.js (15+) App Router
- **Database:** MongoDB & Mongoose
- **Styling:** Tailwind CSS V4
- **Auth:** Custom JWT-based Authentication
- **Icons:** Lucide React

##  Getting Started Locally

### 1. Prerequisites
- Node.js (v18+)
- A MongoDB Cluster or Local Server URL.

### 2. Installation
Clone the repository, then install the required dependencies:
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file and replace the values in env.example file in the root level of your project and include the actual keys eg:
```env
# Your MongoDB connection string
DATABASE_URL="mongodb+srv://<username>:<password>@cluster.mongodb.net/your_db"

# A randomized string to sign JSON Web Tokens
JWT_SECRET="generate_a_random_secure_string_here"
```

### 4. Database Setup & Initialization
This project uses **Mongoose (MongoDB)**. Because Mongoose is an ODM for a NoSQL document database, **there are no database migration files or setup scripts required**.
The collections and schemas will be automatically created and initialized by Mongoose the first time a user registers or a task is created.

### 5. Running the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result!

### 6. Running Tests
This project includes unit testing for the core logic (e.g. JWT Auth decodings) configured using Next.js’s `next/jest`. To run the test suite:
```bash
npm run test
```

### 7. Postman Integration / API Spec
A complete Postman Collection is provided. You can import the `TaskMaster.postman_collection.json` file found in the root directory directly into Postman. It includes pre-configured environment variables and test scripts that automatically bind your `token` upon Login!

---

##  API Documentation Overview

All API interactions strictly require the `Authorization: Bearer <TOKEN>` header, except for registration and login endpoints.

### Authentication Endpoints
- **`POST /api/auth/register`** 
  - Body: `{ "email": "user@example.com", "password": "password123" }`
- **`POST /api/auth/login`**
  - Body: `{ "email": "user@example.com", "password": "password123" }`
  - Returns: `{ "token": "eyJhb...", "user": { ... } }`

### Task Endpoints (Protected)
- **`GET /api/tasks`** - Fetch all tasks for the logged in user.
- **`POST /api/tasks`** - Create a new task.
- **`PUT /api/tasks/:id`** - Update fields dynamically structure (e.g., status, title).
- **`DELETE /api/tasks/:id`** - Delete an existing task belonging to the user.
