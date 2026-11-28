import './Banner.css'
import axios from '../../Services/tmdb'
import Trailer from '../Trailer/Trailer'

import {useState,useEffect} from 'react'
export function Banner(){
    const[movie,setMovie]=useState(null)
    const [selectedMovie, setSelectedMovie] = useState(null)
    useEffect(()=>{
        const fetchBanner=async()=>{
            try {
                const response=await axios.get('/movie/popular')
                const movies=response.data.results 
                const randomMovie=movies[Math.floor(Math.random()*movies.length)]
                setMovie(randomMovie)
            } catch (error) {
                console.log(error)
            }
        }
        fetchBanner()
    },[])
    if (!movie) {
        return <h2>Loading...</h2>
    }
    return(
        <div className="hero">
            <img className='banner-img' src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} alt="" />
            <div className="hero-caption">
                <h1>{movie.title||movie.name}</h1>
                <p>{movie.overview}</p>
                <div className="banner_btn">
                    <button className="btn" onClick={() => setSelectedMovie(movie)}>Play▶</button>
                    <button className="btn">More Info</button>
                </div>
            </div>
            {selectedMovie && (
                <Trailer
                    movie={selectedMovie}
                    onClose={() => setSelectedMovie(null)}
                />
            )}
            
        </div>
    )
}