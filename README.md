# 📦 Inventory API – Node.js + Express + SQLite

A simple API for inventory stock management, built using **Node.js**, **Express**, and **SQLite**. Suitable for warehouse, retail, or office inventory applications, or as a backend developer portfolio project.

## 🚀 Features

* 🔐 **Register & Login (JWT Auth)** – Secure authentication using JSON Web Tokens.
* 👥 **User Roles** – Supports Admin & Staff roles for access control.
* 📦 **Product Management (Master Barang)** – Create, read, update, and delete product data.
* 📥 **Stock In** – Record incoming stock inventory.
* 📤 **Stock Out** – Record outgoing stock inventory.
* ⚠️ **Low Stock Detector** – Alerts when stock items are running low.
* 🗄️ **Lightweight Database** – Uses SQLite for easy setup and portability.
* 🛡️ **Security** – Passwords are securely hashed using **bcrypt**.

## 🛠️ Tech Stack

* **Node.js** (Express Framework)
* **SQLite3**
* **JWT Authentication**
* **bcrypt**
* **dotenv**
* **CORS**

## 📂 Project Structure

## 📂 Project Structure

```bash
inventory-api/
│
├── config/             # Database connection configuration
├── controllers/        # Logic for handling API requests (Auth, Products, Stock)
├── middleware/         # Middleware functions (e.g., JWT Authentication)
├── routes/             # API endpoint definitions
├── database/           # SQLite database location
├── .env                # Environment variables configuration
├── .gitignore          # Files to be ignored by Git
├── app.js              # Main application entry point
├── package.json        # Project dependencies and scripts
└── README.md           # Project documentation
