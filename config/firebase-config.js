// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDkZ3cyzme9od99kTDceAKt_YQM80cvQoM",
  authDomain: "ems-1-da742.firebaseapp.com",
  projectId: "ems-1-da742",
  storageBucket: "ems-1-da742.firebasestorage.app",
  messagingSenderId: "1034593841893",
  appId: "1:1034593841893:web:ca40b4325cdd996ccb1a0c"
};

// Initialize Firebase
 export const app = initializeApp(firebaseConfig);

export const db=getFirestore(app)


//npm install firebase react-bootstrap react-router-dom

