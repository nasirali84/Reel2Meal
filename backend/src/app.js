const express = require("express");
const cookieParser = require("cookie-parser");
const authRouter = require('./routes/auth.routes');
const foodRouter = require('./routes/food.routes');

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use('/api/auth', authRouter)
app.use('/api/food', foodRouter);



app.get("/", (req,res)=>{
    res.send("Welcome to Reel2Meal");
})
// app.use('/api/auth', authRouter);

module.exports = app;