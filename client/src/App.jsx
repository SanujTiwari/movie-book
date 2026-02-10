import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CinemaHalls from "./pages/CinemaHalls";
import ShowTimings from "./pages/ShowTimings";
import Confirmation from "./pages/Confirmation";


const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("loggedUser"));

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
};

const App = () => {
  return (
    <Router>
      <Routes>
        
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cinemas/:movieId"
          element={
            <ProtectedRoute>
              <CinemaHalls />
            </ProtectedRoute>
          }
        />

        <Route
          path="/showtimings/:movieId/:hallId"
          element={
            <ProtectedRoute>
              <ShowTimings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/confirmation/:movieId/:hallId"
          element={
            <ProtectedRoute>
              <Confirmation />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
};

export default App;
