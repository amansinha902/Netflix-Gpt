import React from 'react'

const VideoTitle = ({title,overview}) => {
  return (
    <div className='w-screen aspect-vedio pt-[20%] px-24 absolute text-white bg-gradient-to-b from-black '>
        <h1 className='text-6xl font-bold'>{title}</h1>
        <p className='py-6 text-lg w-1/4'>{overview}</p>
        <div className=''>
            <button className='bg-white text-black p-4 px-12 text-lg  rounded hover:bg-opacity-70'> ⏯ Play</button>
            <button className='bg-gray-500 text-white p-4 px-12 text-lg bg-opacity-50 rounded mx-2'> More Info</button>
        </div>
    </div>
  )
} 

export default VideoTitle