import "../styles/signin.css";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

function SignIn() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignupSubmit = async(e) => {
    e.preventDefault();

    try{
      const res = await axios.post("http://localhost:8000/api/auth/Signin", {
        fullName,
        email,
        password
      })

      if(!res.data.status){
        toast.error(res.data.message, {duration: 4000}); 
        return;
      }
        

      setFullName("");
      setEmail("");
      setPassword("");
      console.log(res);
      toast.success(res.data.message, {duration: 4000});
      
    }
    catch(e){
      console.log(e);
    } 
  }

  return (
    <div className="signin">
      <div className="signin-card">
        <h2>Sign in</h2>
        <p className="subtitle">Create your account — please enter your details</p>

        <form onSubmit={handleSignupSubmit}>
          <input 
            type="text" 
            name="name" 
            placeholder="Full name" 
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <input 
            type="email" 
            name="email" 
            placeholder="Email" 
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input 
            type="password" 
            name="password" 
            placeholder="Password" 
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="actions">
            <button type="submit" className="btn">Sign In</button>
          </div>
        </form>

        <p className="meta">
          Already a user?{' '}
          <button type="button" className="btn ghost" onClick={() => navigate("/login")}>Login</button>
        </p>
      </div>
    </div>
  );
}

export default SignIn;