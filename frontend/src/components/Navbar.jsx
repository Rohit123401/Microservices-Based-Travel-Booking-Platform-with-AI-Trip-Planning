import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="navbar">
      <h2>GoTravel</h2>

      <div className="nav-links">
        <Link to="/">Flights</Link>
        <Link to="/hotels">Hotels</Link>
        <Link to="/transport">Transport</Link>
        <Link to="/booking">Bookings</Link>
        <Link to="/ai">AI Planner</Link>

        {/* ✅ AUTH SECTION */}
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        ) : (
          <>
            <span className="user">Hi, {user.name || "User"}</span>
            <button onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </div>
  );
}