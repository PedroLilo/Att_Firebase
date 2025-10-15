// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDRw6vKj3baD6x5_oJMUS_KaDGc8g91c7g",
  authDomain: "app-biblioteca-fbf53.firebaseapp.com",
  projectId: "app-biblioteca-fbf53",
  storageBucket: "app-biblioteca-fbf53.firebasestorage.app",
  messagingSenderId: "725628159921",
  appId: "1:725628159921:web:432c191ad25ac7e5999f90",
  measurementId: "G-ZSZTRTF32G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);