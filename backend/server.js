const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const todoRoutes = require("./routes/todoRoutes");

dotenv.config();

const app = express();

//Middleware

app.use(cors())
app.use(express.json());
app.use("/api/todos", todoRoutes);


// Database connection and server startup

const startServer = async () => {
    await connectDB();

    app.get("/" , (req, res) => {
        res.send("MERN Todo API is running! Yeah we did it we are getting close to become rich");
    });

    app.listen(process.env.PORT, () => {
        console.log(`Server running on port ${process.env.PORT}`);
    });
};

startServer();