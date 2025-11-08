# 🛍️ MERN E-Commerce Application

A complete full-stack e-commerce solution built with the MERN stack (MongoDB, Express.js, React, Node.js). Features a modern React frontend with Vite and a robust Node.js backend with Express and MongoDB.

![E-Commerce Dashboard](https://via.placeholder.com/800x400/007bff/ffffff?text=E-Commerce+Dashboard)
*Home page with featured products and navigation*

## 🎯 Features

### Frontend Features

- **🔐 Authentication System** - Login, Register, and Profile Management
- **🛒 Shopping Cart** - Add, remove, and update product quantities
- **📦 Product Catalog** - Browse products with responsive grid layout
- **💳 Checkout Process** - Address selection and order placement
- **👤 User Profile** - Personal information and order history
- **📱 Responsive Design** - Optimized for all device sizes
- **🎨 Modern UI** - Clean and intuitive user interface

### Backend Features

- **🔐 JWT-based Authentication** (Access + Refresh Token)
- **👤 User Profile Management** - Update + Get logged-in user
- **🏠 Address Management** (CRUD operations)
- **🛒 Cart Management** - Complete cart functionality
- **✅ Checkout & Order Creation** - Seamless order processing
- **📦 Product Listing** - Product catalog management
- **🌱 Seeder Script** - Pre-loaded products + dummy user

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|------------|---------|
| React 18 | Frontend framework |
| Vite | Build tool and dev server |
| React Router DOM | Client-side routing |
| Axios | HTTP client for API calls |
| Context API | State management |
| Custom CSS | Styling with Flexbox/Grid |
| Emoji Icons | UI icons |

### Backend

| Layer | Technology |
|-------|------------|
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Authentication | JWT (Access + Refresh Token) |
| Security | bcryptjs, cookie-parser, dotenv |
| Development | Nodemon, MongoDB Atlas |
| Additional | Seeder Script, Middleware Auth |

## 🚀 Quick Start

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- MongoDB (local or Atlas)

### Backend Setup

1. **Navigate to backend directory**

   ```bash
   cd backend

2. **Install dependencies**

   ```bash
   npm install

3. **Environment Configuration**
Create a .env file:

   ```bash
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret
    JWT_REFRESH_SECRET=your_refresh_secret

4. **Seed Database (Products + Dummy User)**

   ```bash
   npm run seed

Test Credentials:
Email: <testuser@example.com>
Password: password123

5. **Start Backend Server**

   ```bash
   npm run dev

### Frontend Setup

1. **Navigate to frontend directory**

   ```bash
    cd frontend

2. **Install dependencies**

   ```bash
   npm install

3. **Environment Configuration**
Create a .env file:

   ```bash
    VITE_API_URL=http://localhost:5000/api

4. **Start Development Server**

   ```bash
   npm run dev

5. **Build for Production

   ```bash
    npm run build

### Screenshots

![Login](images/login.png)
![Signup](images/signup.png)
![Cart](images/cart.png)
![Address](images/checkout.png)
![Checkout](images/checkout1.png)
![Home](images/home.png)
![Order Success](images/order-success.png)
![Product](images/product.png)
![Profile](images/profile.png)

### 📌 API Endpoints

### 🔐 Auth Routes

| Method | Endpoint                   | Description                                   |
| ------ | -------------------------- | --------------------------------------------- |
| POST   | `/api/auth/signup`         | Register new user                             |
| POST   | `/api/auth/login`          | Login user, returns access + refresh token    |
| GET    | `/api/auth/me`             | Get logged-in user profile                    |
| PUT    | `/api/auth/update-profile` | Update user profile                           |
| POST   | `/api/auth/refresh`        | Generate new access token using refresh token |
| POST   | `/api/auth/logout`         | Clear refresh token cookie                    |

### 🏠 Address Routes (Protected)

| Method | Endpoint           | Description                          |
| ------ | ------------------ | ------------------------------------ |
| POST   | `/api/address`     | Add new address                      |
| GET    | `/api/address`     | Get all addresses for logged-in user |
| DELETE | `/api/address/:id` | Delete an address                    |

### 🛒 Cart Routes (Protected)

| Method | Endpoint        | Description              |
| ------ | --------------- | ------------------------ |
| POST   | `/api/cart`     | Add product to cart      |
| GET    | `/api/cart`     | Get user's cart items    |
| DELETE | `/api/cart/:id` | Remove product from cart |

### 💳 Checkout Route (Protected)

| Method | Endpoint        | Description                      |
| ------ | --------------- | -------------------------------- |
| POST   | `/api/checkout` | Creates order + clears user cart |

### 📦 Products Route

| Method | Endpoint        | Description      |
| ------ | --------------- | ---------------- |
| GET    | `/api/products` | Get all products |



Demo Video Link - [Watch our demo video](https://www.youtube.com/watch?v=yammCbcfJjM)
