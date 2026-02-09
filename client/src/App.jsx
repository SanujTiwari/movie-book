import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CinemaHalls from "./pages/CinemaHalls";
import ShowTimings from "./pages/ShowTimings";
import Confirmation from "./pages/Confirmation";
import SeatSelection from "./pages/SeatSelection";
import MovieDetails from "./pages/MovieDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default Page */}
        <Route path="/" element={<Dashboard />} />

        {/* Auth Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/movie/:id" element={<MovieDetails />} />

        {/* Booking Flow */}
        <Route path="/cinemas/:movieId" element={<CinemaHalls />} />
        <Route path="/show/:movieId/:hallId" element={<ShowTimings />} />
        <Route path="/success" element={<Confirmation />} />

        {/* Seat Selection */}
        <Route path="/seats/:movieId/:hallId/:time" element={<SeatSelection />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
