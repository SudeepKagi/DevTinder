require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/user");
const app = express();

app.use(express.json());

app.post("/signup", async (req, res) => {
    const userObj = {
        firstName: "Sudeep",
        lastName: "Kagi",
        emailId: "sudeep.kagi@example.com",
        password: "securePassword123", // hash in real apps
        age: 23,
        gender: "Male"
    };

    try {
        const user = new User(userObj);
        await user.save();
        res.send("User Added");
    } catch (err) {
        res.status(500).send("Error saving user: " + err.message);
    }
});

const connectDb = async () => {
    await mongoose.connect(process.env.MONGODB_URI);
};

connectDb()
    .then(() => {
        console.log("Db connected");
        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    })
    .catch((err) => {
        console.error("Connection failed:", err.message);
    });
