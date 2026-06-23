

// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDcUybaTo35QbNPNKjwnc8xH5eqJi8JKRs",
  authDomain: "assignment002-45d8e.firebaseapp.com",
  projectId: "assignment002-45d8e",
  storageBucket: "assignment002-45d8e.firebasestorage.app",
  messagingSenderId: "905387208307",
  appId: "1:905387208307:web:67901ecaa6adab82a80406"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);


