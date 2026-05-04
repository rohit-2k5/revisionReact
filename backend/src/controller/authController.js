const Signin = (req, res) => {
    const {fullName, email, password} = req.body;

    if(!fullName) return res.json({status: false, message: "FullName is required"});
    if(!email) return res.json({status: false, message: "email is required"});
    if(!password) return res.json({status: false, message: "password is required"});

    // now check if the user already exist or not 
    

    
}


const Login = (req, res) => {
    
}


export {Login, Signin};


