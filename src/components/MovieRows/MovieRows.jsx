import axios from '../../Services/tmdb'
import Trailer from '../Trailer/Trailer'
import './Movierows.css'
import {useState,useEffect} from 'react'

function MovieRows({title,endpoint}) {
  const[Movies,setMovies]=useState([])
  const [selectedMovies,setSelectedMovies]=useState(null)
 useEffect(()=>{
  const fetchMovies=async()=>{
    try {
      const response=await axios.get(endpoint)
      console.log(response.data)
      setMovies(response.data.results)
      
    } catch (error) {
      console.log("error in fetching movies",error)
      
    }
  }
  fetchMovies()
 },[endpoint])
  return (
    <div className="movie-row">
    <h2>{title}</h2>
    <div className="movie-container">
      {Movies.map((movie)=>
      <div className="movie-card" key={movie.id} onClick={() => setSelectedMovies(movie)}>
      <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
      <p>{movie.title|| movie.name}</p>
    </div>

      )}
      
    </div>
    {selectedMovies && (
        <Trailer movie={selectedMovies} onClose={() => setSelectedMovies(null)}/>
      )}

    </div>
  )
}

export default MovieRows
