import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar";
import "./ShowTimings.css";

const ShowTimings = () => {
  const { movieId, hallId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  
  const query = new URLSearchParams(location.search);
  const city = query.get("city");

  const [selectedTime, setSelectedTime] = useState("");

  const timings = ["10:00 AM", "2:00 PM", "6:00 PM"];

  const handleBooking = (time) => {
    setSelectedTime(time);

    
    setTimeout(() => {
      navigate(
        `/confirmation/${movieId}/${hallId}?time=${time}&city=${city}`
      );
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

          {selectedTime && (
            <p className="selected-time">
              Selected Show Time: <b>{selectedTime}</b>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShowTimings;
