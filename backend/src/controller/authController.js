import User from "../models/usermodel.js";

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// sigin controller
const Signin = async(req, res) => {
    try{
        const {fullName, email, password} = req.body;

        if(!fullName) return res.json({status: false, message: "FullName is required"});
        if(!email) return res.json({status: false, message: "email is required"});
        if(!password) return res.json({status: false, message: "password is required"});

        // check if user already exist or not 
        const exist = await User.findOne({email});
        if(exist) return res.json({status: false, message: "User already exists"});

        // if user does not exist then creating new user and save it
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            fullName,
            email, 
            password: hashedPassword
        });
        await newUser.save();

        // creating token 
        const token = jwt.sign(
            {userId: newUser._id},
            process.env.JWT_SECRET,
            {expiresIn: "3d"}
        )
        
        // sending cookie to the frontend
        res.cookie("token", token, {
            httpOnly: true,
            secure: false, 
            sameSite: "strict",
            maxAge: 3 * 24 * 60 * 60 * 1000
        })

        return res.json({status: true, message: "SignedUp Successfully", user: {fullName, email}});
    }
    catch(e){
        console.log(e); 
    }   
}

// login controller
const Login = (req, res) => {
    try{

    }
    catch(e){

    }
}


// logout controller
const Logout = (req, res) => {
    try{

    }
    catch(e){

    }
}


export {Login, Signin, Logout};


