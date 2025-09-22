import React, { use } from 'react'
import { auth } from '../utils/firebase';
import { signOut } from "firebase/auth";
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { addUsers, removeUsers } from '../utils/userSlice';
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header_LOGO, SupportedLangs, USER_LOGO } from '../utils/constants';
import { toggleGptSearchView } from '../utils/gptSlice';
import { setLanguage } from '../utils/configSlice';
const Header = () => {
    const user = useSelector((store) => store.user);
    const showGptSearch = useSelector((store) => store.gpt?.isGptSearchView);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                const { uid, email, displayName, photoURL } = user;
                dispatch(addUsers({ uid: uid, email: email, displayName: displayName, photoURL: photoURL }));
                navigate("/browse");
            } else {
                // User is signed out
                dispatch(removeUsers());
                navigate("/");
            }
        });
        return () => unsubscribe();
    }, [])

    const handleSignOut = () => {
        signOut(auth).then(() => {
        }).catch((error) => {
        });
    }
    const HandleGptSearchClick = () => {
        dispatch(toggleGptSearchView());
    }
    const handleLanguageChange = (e) => {
        console.log("lang changed to ", e.target.value);
        dispatch(setLanguage(e.target.value));
    }
    return (
        <div className='absolute px-8 py-2 bg-gradient-to-b from-black z-10 w-screen flex justify-between'>
            <img className='w-44' src={Header_LOGO}
                alt="Logo" />
            {
                user && (
                    <div className="flex p-2">
                        {showGptSearch && <select className='p-2 m-2 bg-gray-900 text-white' id="" onChange={handleLanguageChange}>
                            {SupportedLangs.map((lang) => <option value={lang.code} key={lang.code}>{lang.label}</option>)}

                        </select>}
                        <button className='py-2 px-4 m-2 bg-purple-800 text-white rounded' onClick={HandleGptSearchClick}> {showGptSearch ?'Home Page' : 'GPT Search'}</button>
                        <img className='w-12 h-12' src={user?.photoURL || USER_LOGO}
                            alt="user-logo" />
                        <button className='text-white font-bold m-2' onClick={handleSignOut}> Sign Out </button>
                    </div>)
            }
        </div>
    )
}

export default Header