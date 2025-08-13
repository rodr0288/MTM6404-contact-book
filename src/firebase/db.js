import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBUMkhoaaKLiBHfecLWGSVJpDBMLMLRo88",
  authDomain: "rodr0288-contact-book.firebaseapp.com",
  projectId: "rodr0288-contact-book",
  storageBucket: "rodr0288-contact-book.firebasestorage.app",
  messagingSenderId: "650435510826",
  appId: "1:650435510826:web:f6a93230b1d0b54bc9b953",
  measurementId: "G-F32ZT074QE"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
