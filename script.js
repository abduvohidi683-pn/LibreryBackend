const express = require("express");
const connectDB = require("./config/db");
const bookRouter = require("./routes/bookRoutes");
const userRouter = require("./routes/userRoutes");

const app = express();

app.use(express.json());

connectDB();

app.use("/", bookRouter);
app.use("/", userRouter)

app.listen(3000, ()=> {
    console.log("Server worked!");
});

