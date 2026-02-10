import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [openMenu, setOpenMenu] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Load logged user whenever route changes
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
    setUser(loggedUser);
  }, [location]);

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    setUser(null);
    setOpenMenu(false);

    // ✅ Redirect to Login page
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <h2 className="logo" onClick={() => navigate("/dashboard")}>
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

                {/* ❌ Profile Page not required, so remove */}
                {/* <Link to="/profile" className="dropdown-item">
                  Profile
                </Link> */}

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
