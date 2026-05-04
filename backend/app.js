import dotenv from "dotenv";
dotenv.config();

import authRoutes from "./src/routes/authRoutes.js";

import express from "express";
import mongoose from "mongoose";
import cors from "cors";    
import cookieParser from "cookie-parser";

const app = express();
const port = process.env.PORT;
const DBurl = process.env.DB_URL;

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());


// cors setup 
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
}))


// using auth routes
app.use("/api/auth", authRoutes);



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

