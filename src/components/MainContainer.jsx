import React, { use } from 'react'
import { useSelector } from 'react-redux';
import VideoBackground from './VideoBackground';
import VideoTitle from './VideoTitle';
const MainContainer = () => {
    const movies = useSelector((store) => store.movies?.nowPlayingMovies);
    if(!movies) return; //early return if movies is undefined
    const mainMovies = movies[17];
    const {overview,original_title,id} = mainMovies;
  return (
    <div>
        <VideoTitle title = {original_title} overview ={overview}/>
        <VideoBackground movieId = {id}/>
    </div>
  )
}

export default MainContainer