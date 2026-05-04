import express from "express";
const router = express.Router();


import Signin from "./controller/signin";
import Login from "./controller/Login";


// signin
router.post('/signup', Signin);

// login 
router.post('/login', Login);

module.exports = router;
