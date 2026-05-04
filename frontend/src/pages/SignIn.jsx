import React from "react";
import "../styles/signin.css";
import { useNavigate } from "react-router-dom";

function SignIn() {
  const navigate = useNavigate();

  return (
    <div className="signin">
      <div className="signin-card">
        <h2>Sign in</h2>
        <p className="subtitle">Create your account — please enter your details</p>

        <form onSubmit={(e) => {
          e.preventDefault();
          const form = e.target;
          const name = form.name.value;
          const email = form.email.value;
          const password = form.password.value;
          console.log({ name, email, password });
          // TODO: replace with real submit handler (API call)
        }}>
          <input type="text" name="name" placeholder="Full name" required />
          <input type="email" name="email" placeholder="Email" required />
          <input type="password" name="password" placeholder="Password" required />

          <div className="actions">
            <button type="submit" className="btn">Sign In</button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </form>

        <p className="meta" style={{marginTop:12}}>
          Already a user?{' '}
          <button type="button" className="btn ghost" onClick={() => navigate("/login")}>Login</button>
        </p>
      </div>
    </div>
  );
}

export default SignIn;