import { useParams, useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./CinemaHalls.css";


import { halls } from "../data/halls";

const CinemaHalls = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const query = new URLSearchParams(location.search);
  const city = query.get("city");

  
  const filteredHalls = halls.filter(
    (hall) => hall.location === city
  );

  return (
    <div className="hall-container">
      <Navbar />

      <div className="hall-wrapper">
      
        <h2 className="hall-title">Cinema Halls in {city}</h2>

      
        {filteredHalls.length === 0 ? (
          <div className="no-halls">
            <p>No cinema halls available for this city.</p>

            <button onClick={() => navigate("/dashboard")}>
              Back to Dashboard
            </button>
          </div>
        ) : (

          <div className="hall-grid">
            {filteredHalls.map((hall) => (
              <div key={hall.id} className="hall-card">
                <h3>{hall.name}</h3>
                <p>{hall.location}</p>

                <button
                  onClick={() =>
                    navigate(
                      `/showtimings/${movieId}/${hall.id}?city=${city}`
                    )
                  }
                >
                  Select Hall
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
