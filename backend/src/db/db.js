const mongoose = require("mongoose");

function connectDB() {
    const dbURL = process.env.MONGODB_URL;
    mongoose.connect(dbURL).then(()=>{
        console.log("Db connected successfully");
    }).catch((err)=>{
        console.log("Error connecting to db", err);
    })
}

module.exports = connectDB;