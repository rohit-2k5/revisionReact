import "../styles/login.css";

import { useNavigate } from "react-router-dom";

function LogIn() {
    const navigate = useNavigate();

    return (
    <div className="login">
      <div className="login-card">
        <h2>Log in</h2>
        <p className="subtitle">Welcome back — please login to your account</p>

        <form>
          <input className="" type="email" placeholder="Email" required />
          <input className="" type="password" placeholder="Password" required />

          <div className="actions">
            <button type="submit" className="btn">Login</button>
            <button 
                type="button" 
                className="btn ghost"
                onClick={() => navigate("/")}
            >
                Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LogIn