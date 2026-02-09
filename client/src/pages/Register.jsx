import { useState } from "react";
import { saveData, getData } from "../utils/storage";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

const Register = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleRegister = () => {
    const users = getData("users") || [];
    users.push(user);

    saveData("users", users);

    alert("Registration Successful, You Can Login Now");
    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Signup to Movie Book</h2>

        <input
          type="text"
          placeholder="Full Name"
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />

        <input
          type="email"
          placeholder="Email Address"
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />

        <button onClick={handleRegister}>Signup</button>

        <p>
          Already have an account?{" "}
          <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
