import React from 'react'
import Header from './Header'
const Login = () => {
    const [isSignInForm, setIsSignInForm] = React.useState(true);   
    const toggleSignInForm = () => {
        setIsSignInForm(!isSignInForm);
    }
  return (
    <div>
        <Header/>
        <div className='absolute'>
            <img src="https://assets.nflxext.com/ffe/siteui/vlv3/0b0dad79-ad4d-42b7-b779-8518da389976/web/IN-en-20250908-TRIFECTA-perspective_0647b106-80e1-4d25-9649-63099752b49a_large.jpg" alt="bg" />
        </div>
        <form className='w-3/12 absolute p-12 bg-black my-36 mx-auto right-0 left-0 text-white bg-opacity-70'>
            <h1 className='font-bold text-3xl p-4'>{isSignInForm ? "Sign In " : "Sign Up"}</h1>
             {!isSignInForm && (
                  <input type="text" placeholder='Full Name' className='p-4 m-4 w-full bg-gray-800 rounded' />
            )}
            <input type="text" placeholder='Email Address' className='p-4 m-4 w-full bg-gray-800 rounded' />
            <input type="password" placeholder='Password' className='p-4 m-4 w-full bg-gray-800 rounded' />
           
            <button className='bg-red-600 p-4 m-4 rounded w-full cursor-pointer'>{isSignInForm ? "Sign In " : "Sign Up"}</button>
            <p className='p-4 cursor-pointer' onClick={toggleSignInForm}>{isSignInForm ? "New to Netfilx? Sign Up Now " : "Alrady Registerd Sign In Now"} </p>
        </form>
    </div>
  )
}

export default Login