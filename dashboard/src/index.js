// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import "./index.css";
// import Home from "./components/Home";

// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <Routes>
//         <Route path="/*" element={<Home />} />
//       </Routes>
//     </BrowserRouter>
//   </React.StrictMode>
// );


// 2nd updated

// src/index.js

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import { AuthProvider } from './AuthContext'; // <-- Import from src/AuthContext.js
import App from './components/Apps';          // <-- Import App from src/components/Apps.js

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      {/* --- THIS IS THE FIX --- */}
      {/* Wrap your ENTIRE App in the provider */}
      <AuthProvider>
        <App />
      </AuthProvider>
      {/* --- END OF FIX --- */}
    </BrowserRouter>
  </React.StrictMode>
);



// updated:
// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import "./index.css";
// import Home from "./components/Home";
// import { AuthProvider } from "./AuthContext";

// // --- 1. Import your new pages ---
// // Note: Adjust the path if you placed them differently
// import LoginPage from "./components/Login/LoginPage";
// import SignUpMainPage from "./components/SignUpMain/SignUpMainPage";
// import ProtectedRoute from "./ProtectedRoute"; // Import the protected route

// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(
//   <React.StrictMode>
//     <AuthProvider>
//       <BrowserRouter>
//         <Routes>
//           {/* --- 2. Add public routes for login and signup --- */}
//           <Route path="/login" element={<LoginPage />} />
//           <Route path="/signup" element={<SignUpMainPage />} />
          
//           {/* --- 3. Protect your main app routes --- */}
//           <Route 
//             path="/*" 
//             element={
//               <ProtectedRoute>
//                 <Home />
//               </ProtectedRoute>
//             } 
//           />
//         </Routes>
//       </BrowserRouter>
//     </AuthProvider>
//   </React.StrictMode>
// );