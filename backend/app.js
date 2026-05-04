import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";

const app = express();
const port = 3000;
const DBurl = process.env.DB_URL;

// cors setup 


// database connection
const connectDB = async() =>{
    try{
        await mongoose.connect(DBurl);
        console.log("database connected successfully");
    }
    catch(e){
        console.log(e);
        process.exit(1);
    }
}
connectDB();


app.listen(port, ()=>{
    console.log(`server started at port ${port}`);
})

