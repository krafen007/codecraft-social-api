# CodeCraft Social Media API

## Overview
CodeCraft is a backend API for a social media-style platform, built with Node.js, Express, and MongoDB. It supports user authentication, role-based access control, post management, and a comment system.

## Features
- User Registration & Login with JWT Authentication
- Role-based access control (admin, writer, reader)
- CRUD operations for posts
- Search and pagination for posts
- Comment system (add, retrieve, delete comments)
- Middleware validation using Joi
- Clean and modular folder structure

## Technologies Used
- Node.js
- Express.js
- MongoDB & Mongoose
- JWT 
- Joi
- Cors
- Morgan
- bcrypt
- dotenv

## Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/codecraft-api.git
cd codecraft-api
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory and add the following:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Run the Server
```bash
npm run dev
```

## API Documentation

### Base URL
```
http://localhost:5000/api
```

---

## Authentication

### Register
**POST** `/users/register`

**Body:**
```json
{
  "username": "john",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "token": "jwt_token"
}
```

---

### Login
**POST** `/users/login`

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "jwt_token"
}
```

---

## Posts

### Get All Posts
**GET** `/posts`

**Query Parameters (optional):**
- `search`: Filter by title
- `page`: Page number
- `limit`: Items per page

---

### Create Post
**POST** `/posts`  
**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "title": "My first post",
  "content": "This is the content of the post.",
  "image": "url"
}
```

---

### Update Post
**PUT** `/posts/:id`  
**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "title": "Updated title",
  "content": "Updated content.",
  "image": "url"
}
```

---

### Delete Post
**DELETE** `/posts/:id`  
**Headers:** `Authorization: Bearer <token>`

---


## Roles
- **admin**: Full access to everything
- **writer**: Can create/update/delete own posts, and comment
- **reader**: Can view posts and comments only

