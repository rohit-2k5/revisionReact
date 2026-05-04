import "../styles/signin.css";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function SignIn() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignupSubmit = async(e) => {
    e.preventDefault();

    try{
      const res = await axios.post("http://localhost:3000/Signin", {
        fullName,
        email,
        password
      })

      console.log(res);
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
            onChange={(e) => setFullName(e.target.value)}
          />

          <input 
            type="email" 
            name="email" 
            placeholder="Email" 
            required
            onChange={(e) => setEmail(e.target.value)}
          />

          <input 
            type="password" 
            name="password" 
            placeholder="Password" 
            required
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