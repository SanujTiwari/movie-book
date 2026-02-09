import { useNavigate } from "react-router-dom";
import { getData } from "../utils/storage";
import Navbar from "../components/Navbar";
import "./Confirmation.css";

const Confirmation = () => {
  const navigate = useNavigate();

  // Get last booking
  const bookings = getData("bookings") || [];
  const lastBooking = bookings[bookings.length - 1];

  return (
    <div className="confirm-container">
      <Navbar />

      <div className="confirm-content-wrapper">
        <div className="confirm-card">
          <h2>Booking Confirmed</h2>
          <p>Your ticket has been booked successfully.</p>

          {lastBooking && (
            <div className="ticket-box">
              <h3>Ticket Details</h3>

              <p>
                User: <span>{lastBooking.user}</span>
              </p>

              <p>
                Date: <span>{lastBooking.date}</span>
              </p>

              <p>
                Time: <span>{lastBooking.time}</span>
              </p>

              <p>
                Seats:{" "}
                <span>
                  {lastBooking.seats
                    ? lastBooking.seats.join(", ")
                    : "N/A"}
                </span>
              </p>

              <p>
                Movie ID: <span>{lastBooking.movieId}</span>
              </p>

              <p>
                Hall ID: <span>{lastBooking.hallId}</span>
              </p>
            </div>
          )}

          <button className="back-btn" onClick={() => navigate("/")}>
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;
