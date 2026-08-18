const express = require("express");

const app = express();

app.use("/", (req, res) => {
    res.send(
        "hello Worlds!"
    )
})

app.listen(3000, () => {
    console.log("Server running on the port 3000")
})