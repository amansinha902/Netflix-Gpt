// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB9C5CU9AzkpmRWdus3MBiy5OvwnQ9SF_c",
  authDomain: "netflixgpt-6fc22.firebaseapp.com",
  projectId: "netflixgpt-6fc22",
  storageBucket: "netflixgpt-6fc22.firebasestorage.app",
  messagingSenderId: "417282093702",
  appId: "1:417282093702:web:c5f863045fded4f9add707",
  measurementId: "G-V331J6YJWG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const auth = getAuth(); 

export { auth };