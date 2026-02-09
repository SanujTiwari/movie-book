import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { saveData, getData } from "../utils/storage";
import "./SeatSelection.css";

const SeatSelection = () => {
    const { movieId, hallId, time } = useParams();
    const navigate = useNavigate();

    // 6 Rows, 8 Columns
    const rows = ["A", "B", "C", "D", "E", "F"];
    const cols = Array.from({ length: 8 }, (_, i) => i + 1);

    // Randomly occupy some seats for realism
    const [occupiedSeats] = useState(["A3", "B5", "C2", "C3", "E6", "F1"]);
    const [selectedSeats, setSelectedSeats] = useState([]);

    const toggleSeat = (seatId) => {
        if (occupiedSeats.includes(seatId)) return;

        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(selectedSeats.filter((id) => id !== seatId));
        } else {
            setSelectedSeats([...selectedSeats, seatId]);
        }
    };

    const handleConfirmBooking = () => {
        if (selectedSeats.length === 0) {
            alert("Please select at least one seat! 💺");
            return;
        }

        const user = getData("loggedUser");
        const booking = {
            user: user.email,
            movieId,
            hallId,
            date: new Date().toLocaleDateString(),
            time,
            seats: selectedSeats, // Added seats to booking
        };

        let bookings = getData("bookings") || [];
        bookings.push(booking);
        saveData("bookings", bookings);

        // Simulate processing
        setTimeout(() => {
            navigate("/success");
        }, 800);
    };

    return (
        <div className="seat-container">
            <Navbar />
            <div className="seat-wrapper">
                <h2 className="seat-title">Select Seats</h2>
                 <p className="seat-subtitle">
                   Show Time: {time} | Screen 1
                   </p>


                {/* Screen Visual */}
                <div className="screen-container">
                    <div className="screen"></div>
                    <p>SCREEN</p>
                </div>

                {/* Seat Grid */}
                <div className="seat-grid">
                    {rows.map((row) => (
                        <div key={row} className="seat-row">
                            <span className="row-label">{row}</span>
                            {cols.map((col) => {
                                const seatId = `${row}${col}`;
                                const isOccupied = occupiedSeats.includes(seatId);
                                const isSelected = selectedSeats.includes(seatId);

                                return (
                                    <div
                                        key={seatId}
                                        className={`seat ${isOccupied ? "occupied" : ""} ${isSelected ? "selected" : ""
                                            }`}
                                        onClick={() => toggleSeat(seatId)}
                                    >
                                        {col}
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>

                {/* Legend */}
                <div className="seat-legend">
                    <div className="legend-item">
                        <div className="seat available"></div> Available
                    </div>
                    <div className="legend-item">
                        <div className="seat selected"></div> Selected
                    </div>
                    <div className="legend-item">
                        <div className="seat occupied"></div> Booked
                    </div>
                </div>  

                {/* Info & Action */}
                <div className="seat-action-bar">
                    <div className="selected-info">
                        <p>Selected: {selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}</p>
                        <p>Total Price: ₹{selectedSeats.length * 250}</p>
                    </div>
                    <button className="confirm-btn" onClick={handleConfirmBooking}>
                      Confirm
                     </button>

                </div>
            </div>
        </div>
    );
};

export default SeatSelection;
