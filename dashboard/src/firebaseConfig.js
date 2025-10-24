// src/firebaseConfig.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// This is your config object from the Firebase website
const firebaseConfig = {
  apiKey: "AIzaSyBsd1IhHrDNwSpVtvQZ-dEpX8qVWztjhxA",
  authDomain: "zerodha-d589c.firebaseapp.com",
  projectId: "zerodha-d589c",
  storageBucket: "zerodha-d589c.appspot.com",
  messagingSenderId: "815738747183",
  appId: "1:815738747183:web:0459b5b0f1980b54abf9da",
  measurementId: "G-HFLYD94XLW"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get the Auth and Firestore services
const auth = getAuth(app);
const db = getFirestore(app);

// Export them so you can use them in other files
export { auth, db };