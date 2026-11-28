import React from 'react'
import './Home.css'
import { Navbar } from '../../components/Navbar/Navbar'
import {Banner} from '../../components/Banner/Banner'
import MovieRows from '../../components/MovieRows/MovieRows'
import Footer from '../../components/Footer/Footer'
function Home() {
  return (
    <div className='home'>
      <Navbar/>
      <Banner/>
      <MovieRows title="Popular on Netflix" endpoint="/movie/popular" />

      <MovieRows title="Top Rated Movies" endpoint="/movie/top_rated" />

      <MovieRows title="Upcoming Movies" endpoint="/movie/upcoming" />

      <MovieRows title="Popular TV Shows" endpoint="/tv/popular" />
      <Footer/>

    </div>
  )
}

export default Home
