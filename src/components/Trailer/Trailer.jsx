import React from 'react'
import './Trailer.css'
import { useState,useEffect } from 'react'
import axios from "../../Services/tmdb";

function Trailer({movie,onClose}) {
    const [trailerKey,setTrailerKey]=useState(null)
    useEffect(() => {
        const fetchTrailer = async () => {
          try {
            const response = await axios.get( `/movie/${movie.id}/videos`);
            console.log("Video response:", response.data);
    
            const videos = response.data.results;
            const trailer = videos.find(
              (video) =>
                video.site === "YouTube" &&
                video.type === "Trailer"
            );
    
            if (trailer) {
              setTrailerKey(trailer.key);
            } else {
              console.log("No trailer available for this movie");
              console.log("All videos:", videos);
console.log("Selected trailer:", trailer);
            }
          } catch (error) {
            console.log("Trailer fetching error:", error);
          }
        };
    
        fetchTrailer();
      }, [movie.id]);
    
  return (
    <div className='trailer-overlay' onClick={onClose}>
        <div className="trailer-container" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={onClose}></button>
            <h2>{movie.title||movie.name}</h2>
            {trailerKey ? (
          <iframe
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
            title={`${movie.title || movie.name} Trailer`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <p>Trailer not available for this movie.</p>
        )}
        </div>
      
    </div>
  )
}

export default Trailer
