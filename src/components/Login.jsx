import React from 'react'
import Header from './Header'
import { checkValidData } from '../utils/validate';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from '../utils/firebase';
import { useDispatch } from 'react-redux';
import { addUsers } from '../utils/userSlice';
import { USER_LOGO,MAIN_SCREEN_BG } from '../utils/constants';
const Login = () => {
    const [isSignInForm, setIsSignInForm] = React.useState(true);
    const [errorMessage, setErrorMessage] = React.useState("");

    const emailRef = React.useRef(null);
    const passwordRef = React.useRef(null);
    const nameRef = React.useRef(null);
    const dispatch = useDispatch();
    const handleButtonClick = () => {
        const error = checkValidData(emailRef.current.value, passwordRef.current.value);
        setErrorMessage(error);
        if (error) return;

        if (!isSignInForm) {

            createUserWithEmailAndPassword(auth, emailRef.current.value, passwordRef.current.value)
                .then((userCredential) => {
                    // Signed up 
                    const user = userCredential.user;
                    updateProfile(user, {
                        displayName: nameRef.current.value, photoURL: USER_LOGO
                    }).then(() => {
                        const { uid, email, displayName, photoURL } = auth.currentUser;
                        dispatch(addUsers({ uid: uid, email: email, displayName: displayName, photoURL: photoURL }))
                    }).catch((error) => {
                    });
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    setErrorMessage(errorMessage + " -> " + errorCode);

                });
        } else {

            signInWithEmailAndPassword(auth, emailRef.current.value, passwordRef.current.value)
                .then((userCredential) => {
                    // Signed in 
                    const user = userCredential.user;

                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                });
        }
    }
    const toggleSignInForm = () => {
        setIsSignInForm(!isSignInForm);

    }
    return (
        <div>
            <Header />
            <div className='absolute'>
                <img src={MAIN_SCREEN_BG} alt="bg" />
            </div>
            <form onSubmit={(e) => e.preventDefault()} className='w-3/12 absolute p-12 bg-black my-36 mx-auto right-0 left-0 text-white bg-opacity-70'>
                <h1 className='font-bold text-3xl p-4'>{isSignInForm ? "Sign In " : "Sign Up"}</h1>
                {!isSignInForm && (
                    <input ref={nameRef} type="text" placeholder='Full Name' className='p-4 m-4 w-full bg-gray-800 rounded' />
                )}
                <input ref={emailRef} type="text" placeholder='Email Address' className='p-4 m-4 w-full bg-gray-800 rounded' />
                <input ref={passwordRef} type="password" placeholder='Password' className='p-4 m-4 w-full bg-gray-800 rounded' />
                <p className='text-red-500 p-4 font-bold text-lg'>{errorMessage}</p>
                <button className='bg-red-600 p-4 m-4 rounded w-full cursor-pointer' onClick={handleButtonClick}>{isSignInForm ? "Sign In " : "Sign Up"}</button>
                <p className='p-4 cursor-pointer' onClick={toggleSignInForm}>{isSignInForm ? "New to Netfilx? Sign Up Now " : "Alrady Registerd Sign In Now"} </p>
            </form>
        </div>
    )
}

export default Login