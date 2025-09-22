import React from 'react'
import GptSearchBar from './GptSearchBar'
import GptSearchMovieSuggestions from './GptSearchMovieSuggestions'
import { MAIN_SCREEN_BG } from '../utils/constants'
const GptSearch = () => {
    return (
        <div>
            <div className='absolute -z-10 opacity-90'>
                <img src={MAIN_SCREEN_BG} alt="bg" />
            </div>
            <GptSearchBar />
            <GptSearchMovieSuggestions />
        </div>
    )
}

export default GptSearch