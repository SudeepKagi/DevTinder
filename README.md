# 💖 DevTinder

> DevTinder is a foundational backend API built with Express.js and MongoDB, designed to demonstrate basic user registration and data persistence. It provides a `/signup` endpoint that currently saves predefined, hardcoded user profile information to a MongoDB database.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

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
* **Demonstrative User Registration API:** Provides a `POST /signup` endpoint that showcases basic data persistence by saving a predefined, hardcoded user profile to a MongoDB database.
* **User Profile Data Management:** Defines a `User` Mongoose schema to structure essential user details including `firstName`, `lastName`, `emailId`, `password`, `age`, and `gender`.
* **Robust MongoDB Integration:** Utilizes Mongoose for seamless connection and interaction with a MongoDB instance for flexible NoSQL data storage.

---

## 🛠️ Tech Stack

| Category | Technology | Purpose |
| :-------------- | :------------------- | :----------------------------------------------------- |
| Language | JavaScript | Core programming language for server-side logic |
| Runtime | Node.js | Server-side JavaScript execution environment |
| Framework | Express | Fast, unopinionated web framework for API development |
| Database | MongoDB (Mongoose) | NoSQL database for flexible data storage and object modeling |
| Package Manager | npm | Manages project dependencies and scripts |

---

## 📁 Project Structure

```
devtinder/
├── src/ # Application source code
│ ├── app.js # Main Express application entry point, defines routes and database connection
│ └── models/ # Mongoose schemas for defining database models
├── README.md
├── package-lock.json
└── package.json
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

To get DevTinder up and running locally, follow these steps:

1. **Clone the Repository:**
 ```bash
 git clone https://github.com/your-username/devtinder.git # Replace with the actual repository URL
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
 # For development (with nodemon for auto-restarts)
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

The following API endpoint is available:

| Method | Endpoint | Auth | Description |
| :----- | :-------- | :--- | :------------------------------------------------------------------------ |
| `POST` | `/signup` | None | Registers a new user by saving predefined, hardcoded user data to the database. |

---

## 🗄️ Database Models

This project uses the following Mongoose model for data persistence:

| Model | Key Fields | Description |
| :----- | :------------------------------------------------------ | :--------------------------------- |
| `User` | `firstName`, `lastName`, `emailId`, `password`, `age`, `gender` | Stores individual user profile information. |

---

## 📜 Available Scripts

In the project directory, you can run:

* **`npm start`**:
 Starts the Express server in production mode by executing `node src/app.js`.

* **`npm dev`**:
 Starts the Express server in development mode using `nodemon` (`nodemon src/app.js`), which automatically restarts the server when file changes are detected.