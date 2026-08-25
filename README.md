# 💖 DevTinder

> DevTinder is a minimalist backend API built with Express.js and MongoDB, providing a foundational user registration endpoint. It's designed to serve as the core user management service for a social or dating application, though its current `/signup` route demonstrates basic user creation with hardcoded data.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white) ![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)

---

## 📋 Table of Contents
* [✨ Features](#-features)
* [🛠️ Tech Stack](#️-tech-stack)
* [📁 Project Structure](#-project-structure)
* [⚙️ Installation & Setup](#️-installation--setup)
* [🔐 Environment Variables](#-environment-variables)
* [🌐 API Reference](#-api-reference)
* [🗄️ Database Models](#-database-models)
* [📜 Available Scripts](#-available-scripts)

---

## ✨ Features

* **User Registration Endpoint:** Provides an API route (`/signup`) for user creation, currently demonstrating basic data persistence.
* **User Profile Storage:** Persists user data, including `firstName`, `lastName`, `emailId`, `age`, and `gender`, in a MongoDB database using Mongoose schemas.
* **MongoDB Integration:** Seamlessly connects to a MongoDB instance for robust and scalable data management.

---

## 🛠️ Tech Stack

| Category | Technology | Purpose |
| :-------------- | :-------------- | :----------------------------------------- |
| Language | JavaScript | Core programming language |
| Runtime | Node.js | Server-side JavaScript execution |
| Framework | Express | Fast, unopinionated, minimalist web framework |
| Database | MongoDB (Mongoose) | NoSQL database for flexible data storage |
| Package Manager | npm | Manages project dependencies and scripts |

---

## 📁 Project Structure

```
devtinder/
├── src/ # Application source code
│ ├── app.js # Main Express application entry point, handles routes and database connection
│ └── models/ # Mongoose schemas for defining database models
│ └── user.js # User schema definition
├── README.md # Project documentation
├── package-lock.json # Records exact dependency versions
└── package.json # Project metadata, scripts, and dependencies
```


---

## 🏛️ System Architecture

```mermaid
flowchart TD
 devtinder["devtinder(Express)"]
 subgraph Storage ["Databases & Storage"]
 db_mongodb[("MongoDB")]
 end
 devtinder -.-> |"User"| db_mongodb
 devtinder -.-> |"MongoDB"| db_mongodb
```


---

## ⚙️ Installation & Setup

To get this project up and running locally, follow these steps:

1. **Clone the Repository:**
 ```bash
 git clone https://github.com/your-username/devtinder.git
 cd devtinder
 ```

2. **Install Dependencies:**
 ```bash
 npm install
 ```

3. **Configure Environment Variables:**
 Create a `.env` file in the root of the project and add your MongoDB connection string. Refer to the [Environment Variables](#-environment-variables) section for details.

4. **Run the Application:**
 You can start the application in development mode (with auto-restarts) or production mode:
 ```bash
 # For development (with nodemon)
 npm run dev

 # For production
 npm start
 ```
 The server will start on `http://localhost:3000`.

---

## 🔐 Environment Variables

To run this project, you will need to set up the following environment variable in a `.env` file at the root of your project:

| Variable | Required | Description |
| :------------ | :------- | :--------------------------------------------- |
| `MONGODB_URI` | Yes | The connection string for your MongoDB database. |

---

## 🌐 API Reference

The following API endpoints are available:

| Method | Endpoint | Auth | Description |
| :----- | :-------- | :--- | :--------------------------------------------------------- |
| `POST` | `/signup` | None | Registers a new user (currently saves hardcoded user data). |

---

## 🗄️ Database Models

This project uses the following Mongoose model for data persistence:

| Model | Key Fields | Description |
| :----- | :-------------------------------------------------- | :-------------------------------- |
| `User` | `firstName`, `lastName`, `emailId`, `password`, `age`, `gender` | Stores individual user profile information. |

---

## 📜 Available Scripts

In the project directory, you can run:

* **`npm start`**:
 Starts the Express server in production mode.

* **`npm dev`**:
 Starts the Express server in development mode using `nodemon`, which automatically restarts the server when file changes are detected.