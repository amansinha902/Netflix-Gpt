import React from 'react'
import lang from '../utils/languageConstants'
import { useSelector } from 'react-redux';
import { useRef } from 'react';
import openai from '../utils/openAI';
import { useEffect } from 'react';
const GptSearchBar = () => {
    const searchText = useRef(null)
    const userLang = useSelector((store) => store.config.language);
    const handleGptSearchClick = async () => {
        const query = searchText.current.value;
        if (!query) return; // Don't make API call if query is empty
       
        try {
            const gptResult = await openai.chat.completions.create({
                messages: [
                    {
                    role: "system",
                    content: "You are a movie recommendation system. Provide exactly 5 movie suggestions in a comma-separated format."
                    },
                    {
                    role: "user",
                    content: "Suggest movies matching this description: " + query
                    }
                ],
                model: "gpt-3.5-turbo",
                temperature: 0.7,
                max_tokens: 150
            });
            
            const suggestions = gptResult.choices[0].message.content;
            console.log("Movie suggestions:", suggestions);
        } catch (error) {
            if (error.status === 429) {
                console.error("Rate limit exceeded. Please try again later.");
                // Add user notification here
            } else {
                console.error("Error calling OpenAI:", error);
            }
        }
    }
    return (
        <div className='pt-[15%] flex justify-center'>
            <form action="" className='bg-black w-1/2 grid grid-cols-12 rounded-lg' onSubmit={(e) => e.preventDefault()} >
                <input ref={searchText} type="text" className='p-4 m-4 col-span-9' placeholder={lang[userLang].gptSearchPlaceholder} />
                <button className='py-2 px-4 m-4 bg-red-700 text-white rounded-lg col-span-3' onClick={handleGptSearchClick}>{lang[userLang].search}</button>
            </form>
        </div>
    )
}

export default GptSearchBar