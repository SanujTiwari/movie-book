import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("avengers");
  const [city, setCity] = useState("Jalandhar");
  const [showPopup, setShowPopup] = useState(false);

  const navigate = useNavigate();

  const punjabCities = [
    "Jalandhar",
    "Amritsar",
    "Phagwara",
    "Ludhiana",
    "Hoshiarpur",
  ];

  // Fetch Movies
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${
            import.meta.env.VITE_OMDB_KEY
          }&s=${search}`
        );

        const data = await res.json();

        if (data.Search) {
          setMovies(data.Search);
        }
      } catch (error) {
        console.error("Failed to fetch movies:", error);
      }
    };

    fetchMovies();
  }, [search]);

  // Book Ticket Logic
  const handleBook = (id) => {
    const user = localStorage.getItem("loggedUser");

    if (!user) {
      setShowPopup(true);
    } else {
      navigate(`/cinemas/${id}?city=${city}`);
    }
  };

  return (
    <div className="dashboard-container">
      <Navbar />

      <div className="dashboard-wrapper">
        <h2 className="section-title">Movie List</h2>

        {/* Filters */}
        <div className="filters">
          <input
            placeholder="Search movie name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={city} onChange={(e) => setCity(e.target.value)}>
            {punjabCities.map((c, i) => (
              <option key={i} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Movie Grid */}
        <div className="movie-grid">
          {movies.slice(1).map((movie) => (
            <div className="movie-card" key={movie.imdbID}>
              <div className="movie-poster">
                <img src={movie.Poster} alt={movie.Title} />
              </div>

              <div className="movie-info">
                <h3>{movie.Title}</h3>

                <div className="movie-meta">
                  <span>{movie.Year}</span>
                  <span>•</span>
                  <span>{movie.Type}</span>
                </div>

                <button
                  className="btn-book-center"
                  onClick={() => handleBook(movie.imdbID)}
                >
                  Book Ticket
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>Login Required</h2>
            <p>Please login or register to continue booking.</p>

            <div className="popup-buttons">
              <button onClick={() => navigate("/login")}>Login</button>
              <button onClick={() => navigate("/register")}>Register</button>
            </div>

            <span className="close-btn" onClick={() => setShowPopup(false)}>
              Close
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
