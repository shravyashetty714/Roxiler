# RateIt - Full-Stack Store Rating System 🌟

RateIt is a premium, full-stack web application designed for a Store Rating ecosystem. It allows users to discover local stores, submit ratings, and enables store owners and administrators to manage the platform with ease.

---

## ✨ Features

### 🛡️ System Administrator
- **Dynamic Dashboard**: View total users, registered stores, and submitted ratings at a glance.
- **User Management**: Create, view, and filter users (Admin, Normal, Owner) with advanced sorting.
- **Store Management**: Register new stores and link them to owners.
- **Real-time Insights**: View store performance and average ratings across the platform.

### 👤 Normal User
- **Store Discovery**: Search for stores by name or address with an interactive explorer.
- **Interactive Ratings**: Submit new ratings (1-5 stars) or modify existing ones with a smooth, animated interface.
- **Profile Security**: Update personal details (Name, Address) and reset passwords securely.

### 🏪 Store Owner
- **Business Dashboard**: Track your store's average rating and total review count.
- **Customer Transparency**: View a detailed list of all users who have rated your store.

---

## 🛠️ Technology Stack
- **Frontend**: React.js with Vite, Framer Motion (Animations), Lucide (Icons).
- **Backend**: Node.js, Express.js.
- **Database**: MySQL with Sequelize ORM.
- **Design**: Modern Dark Theme (Neon Slate), Glassmorphism, and Responsive Layout.

---

## 🚀 Installation & Setup

### 1. Prerequisites
- **Node.js** (v16+)
- **XAMPP** (or any MySQL server)

### 2. Database Configuration
1. Open the **XAMPP Control Panel** and start **Apache** and **MySQL**.
2. Go to `http://localhost/phpmyadmin/`.
3. Create a new database named `store_rating_db`.
4. (Optional) Check `backend/.env` to ensure the credentials match your MySQL setup (default is user: `root`, no password).

### 3. Backend Setup
```powershell
# Open a terminal in the 'backend' folder
cd backend
npm install
npm run seed   # Re-populates the DB with test data
npm run dev    # Starts server on http://localhost:5000
```

### 4. Frontend Setup
```powershell
# Open a second terminal tab in the 'frontend' folder
cd frontend
npm install
npm run dev    # Starts the app (usually on http://localhost:5173)
```

---

## 📖 User Guide

### How to use as an Admin:
1. Log in with `admin@rolixer.com`.
2. Use the **Add User** button to create a **Store Owner**.
3. Use the **Add Store** button to register a new store and select the owner you just created.
4. Monitor the platform stats from the dashboard.

### How to use as a Normal User:
1. Sign up from the registration page.
2. Browse stores on the home page.
3. Click **Submit Rating** on a store card to open the star-rating drawer.
4. To change your review, click **Modify Rating**.

### How to use as a Store Owner:
1. Log in with an account created by the Admin.
2. View your store's average performance on your dashboard.
3. Scroll down to see which users have been rating your business.

---

## 🔐 Test Credentials
| Role | Email | Password |
| :--- | :--- | :--- |
| **System Admin** | `admin@rolixer.com` | `Password@123` |
| **Store Owner** | `owner@coffee.com` | `Password@123` |
| **Normal User** | `alice@example.com` | `Password@123` |

---

Developed as part of the FullStack Coding Challenge. 🚀