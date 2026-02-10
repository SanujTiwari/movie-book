import { useNavigate, useParams, useLocation } from "react-router-dom";
import { getData, saveData } from "../utils/storage";
import Navbar from "../components/Navbar";
import { halls } from "../data/halls";
import "./Confirmation.css";

const Confirmation = () => {
  const navigate = useNavigate();
  const { movieId, hallId } = useParams();
  const location = useLocation();

  
  const query = new URLSearchParams(location.search);
  const time = query.get("time");
  const city = query.get("city");

  const date = new Date().toDateString();

  
  const loggedUser = getData("loggedUser");

  
  const selectedHall = halls.find(
    (h) => h.id === parseInt(hallId)
  );

  
  const bookingDetails = {
    user: loggedUser?.email || "Guest",
    movieId,
    city,
    cinemaHall: selectedHall?.name || "Unknown Hall",
    date,
    time,
  };

  const bookings = getData("bookings") || [];

  const alreadySaved = bookings.some(
    (b) =>
      b.movieId === movieId &&
      b.hallId === hallId &&
      b.time === time &&
      b.date === date
  );

  if (!alreadySaved) {
    saveData("bookings", [...bookings, bookingDetails]);
  }

  return (
    <div className="confirm-container">
      <Navbar />

      <div className="confirm-content-wrapper">
        <div className="confirm-card">
          <h2>Booking Confirmed</h2>
          <p>Your ticket has been successfully booked.</p>

          <div className="ticket-box">
            <h3>Ticket Details</h3>

            <p>
              User: <span>{bookingDetails.user}</span>
            </p>

            <p>
              City: <span>{bookingDetails.city}</span>
            </p>

            <p>
              Cinema Hall: <span>{bookingDetails.cinemaHall}</span>
            </p>

            <p>
              Date: <span>{bookingDetails.date}</span>
            </p>

            <p>
              Time: <span>{bookingDetails.time}</span>
            </p>

            <p>
              Movie ID: <span>{bookingDetails.movieId}</span>
            </p>
          </div>

          <button
            className="back-btn"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;
