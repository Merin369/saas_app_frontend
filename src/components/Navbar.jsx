import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          SaaSify
        </Link>

        <div className="nav-links">
          {user?.role === "admin" && <Link to="/admin">Admin</Link>}
          {user && <Link to="/dashboard">Dashboard</Link>}

          {!user && (
            <>
              <Link to="/login" className="outline">
                Login
              </Link>
              <Link to="/signup" className="filled">
                Sign Up
              </Link>
            </>
          )}

          {user && (
            <button onClick={logout} className="logout">
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
