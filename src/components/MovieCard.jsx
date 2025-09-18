import React from 'react'
import { IMG_CDN_URL } from '../utils/constants'

const MovieCard = ({posterId}) => {
  return (
    <div className='w-48 pr-4 scrollbar-hide hover:scale-105 transform transition duration-300 ease-in-out'>
        <img src={IMG_CDN_URL + posterId} alt="poster" />
    </div>
  )
}

export default MovieCard