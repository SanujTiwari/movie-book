import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [openMenu, setOpenMenu] = useState(false);

  const navigate = useNavigate();

  // Load logged user
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
    setUser(loggedUser);
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <h2 className="logo" onClick={() => navigate("/")}>
        🎬 MovieBook
      </h2>

      {/* Right Side */}
      <div className="nav-right">
        {!user ? (
          <>
            <Link to="/login" className="nav-btn login-btn">
              Login
            </Link>

            <Link to="/register" className="nav-btn signup-btn">
              Signup
            </Link>
          </>
        ) : (
          <div className="profile-area">
            {/* Profile Button */}
            <button
              className="profile-btn"
              onClick={() => setOpenMenu(!openMenu)}
            >
              {user.name}
            </button>

            {/* Dropdown */}
            {openMenu && (
              <div className="dropdown">
                <p className="dropdown-item">{user.email}</p>

                <Link to="/profile" className="dropdown-item">
                  Profile
                </Link>

                <button onClick={handleLogout} className="dropdown-logout">
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
