import { halls } from "../data/halls";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./CinemaHalls.css";

const CinemaHalls = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const city = searchParams.get("city") || "Jalandhar";

  // Filter halls by city
  const filteredHalls = halls.filter((hall) => hall.location === city);

  return (
    <div className="hall-container">
      <Navbar />

      <div className="hall-wrapper">
        <h2 className="hall-title">Cinemas in {city}</h2>

        {filteredHalls.length === 0 ? (
          <div className="no-halls">
            <h3>No cinemas found in {city}</h3>
            <button onClick={() => navigate("/")}>Go Back</button>
          </div>
        ) : (
          <div className="hall-grid">
            {filteredHalls.map((hall) => (
              <div key={hall.id} className="hall-card">
                <h3>{hall.name}</h3>
                <p>Location: {hall.location}</p>

                <button
                  onClick={() => navigate(`/show/${movieId}/${hall.id}`)}
                >
                  Select Show Time
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CinemaHalls;
