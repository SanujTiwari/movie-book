import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar";
import "./ShowTimings.css";

const ShowTimings = () => {
  const { movieId, hallId } = useParams();
  const navigate = useNavigate();

  const [selectedTime, setSelectedTime] = useState("");

  const timings = ["10:00 AM", "2:00 PM", "6:00 PM"];

  const handleBooking = (time) => {
    setSelectedTime(time);

    // Go to Seat Selection Page
    setTimeout(() => {
      navigate(`/seats/${movieId}/${hallId}/${time}`);
    }, 300);
  };

  return (
    <div className="show-container">
      <Navbar />

      <div className="show-wrapper">
        <div className="show-card">
          <h2 className="show-title">Select Show Timing</h2>

          <p className="show-date">
            Date: {new Date().toDateString()}
          </p>

          <div className="time-grid">
            {timings.map((t, index) => (
              <button
                key={index}
                className={`time-btn ${
                  selectedTime === t ? "selected" : ""
                }`}
                onClick={() => handleBooking(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowTimings;
