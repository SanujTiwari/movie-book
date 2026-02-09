import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./MovieDetails.css";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${
          import.meta.env.VITE_OMDB_KEY
        }&i=${id}&plot=full`
      );

      const data = await res.json();
      setMovie(data);
    };

    fetchDetails();
  }, [id]);

  if (!movie) return <div className="loading">Loading...</div>;

  return (
    <div className="details-container">
      <Navbar />

      <div className="details-content">
        {/* Poster */}
        <div className="poster-wrapper">
          <img src={movie.Poster} alt={movie.Title} />
        </div>

        {/* Info */}
        <div className="info-wrapper">
          <h1>{movie.Title}</h1>

          <p className="meta">
            {movie.Year} • {movie.Runtime} • {movie.Rated}
          </p>

          {/* Genres */}
          <div className="tags">
            {movie.Genre.split(", ").map((g) => (
              <span key={g} className="tag">
                {g}
              </span>
            ))}
          </div>

          {/* Plot */}
          <p className="plot">{movie.Plot}</p>

          {/* Credits */}
          <div className="credits">
            <p>
              <strong>Director:</strong> {movie.Director}
            </p>
            <p>
              <strong>Cast:</strong> {movie.Actors}
            </p>
          </div>

          {/* Button */}
          <button
            className="btn-book"
            onClick={() => navigate(`/cinemas/${id}`)}
          >
            Book Tickets
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
