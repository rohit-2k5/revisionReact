import express from "express";
const router = express.Router();


import { Signin, Login, Logout } from "../controller/authController.js";


// signin
router.post('/signin',Signin);

// login 
router.post('/login', Login);

// logout
router.get('/logout', Logout);


export default router;