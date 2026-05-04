import './Navbar.css';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
    const navigate = useNavigate();

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <h1 className="app-name" onClick={() => navigate("/")}>CloudSync</h1>
            </div>
            <div className="navbar-right">
                <button 
                    className="btn btn-login"
                    onClick={() => navigate('/login')}
                    >
                    Login
                </button>

                <button 
                    className="btn btn-signin"
                    onClick={() => navigate('/signin')}
                    >
                    Sign In
                </button>
            </div>
        </nav>
    );
}