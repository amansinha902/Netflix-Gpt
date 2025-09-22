import React from 'react'
import lang from '../utils/languageConstants'
import { useSelector } from 'react-redux';
const GptSearchBar = () => {
    const userLang = useSelector((store)=>store.config.language);
  return (
    <div className='pt-[15%] flex justify-center'>
        <form action=""className='bg-black w-1/2 grid grid-cols-12 rounded-lg' >
            <input type="text" className='p-4 m-4 col-span-9' placeholder={lang[userLang].gptSearchPlaceholder} />
            <button className='py-2 px-4 m-4 bg-red-700 text-white rounded-lg col-span-3'>{lang[userLang].search}</button>
        </form>
    </div>
  )
}

export default GptSearchBar