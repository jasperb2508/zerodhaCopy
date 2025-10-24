// src/AuthContext.js

import React, { useContext, useState, useEffect } from 'react';
import { auth, db } from './firebaseConfig'; // Your firebase config
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

// Create the Auth Context
const AuthContext = React.createContext();

// Create a custom hook to use the Auth Context
// export function useAuth() {
//   return useContext(AuthContext);
// }

// src/AuthContext.js

export function useAuth() {
  const context = useContext(AuthContext);
  
  // This check provides a much better error message
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

// Create the AuthProvider component
export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // This function gets the user's name from Firestore
  async function fetchUserData(uid) {
    try {
      const userDocRef = doc(db, "users", uid); 
      const userDocSnap = await getDoc(userDocRef);
      if (userDocSnap.exists()) {
        setUserData(userDocSnap.data());
      } else {
        console.log("No user data found in Firestore!");
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  }

  // This function logs the user out
  async function handleLogout() {
    try {
      await signOut(auth);
      // The listener below will handle the rest
    } catch (error) {
      alert(error.message);
    }
  }

  // This effect runs once to check the user's auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        // User is signed in, fetch their data
        await fetchUserData(user.uid);
      } else {
        // User is signed out, clear their data
        setUserData(null);
      }
      setLoading(false);
    });

    return unsubscribe; // Cleanup on unmount
  }, []);

  // The values to pass to all children
  const value = {
    currentUser,
    userData,
    loading,
    handleLogout
  };

  // We return the provider, passing the value to its children
  // We don't render anything until the initial loading is done
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}