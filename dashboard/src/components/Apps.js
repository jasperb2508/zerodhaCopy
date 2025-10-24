import React from "react";

const Apps = () => {
  return <h1>Apps</h1>;
};

export default Apps;


// updated:

// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// // import { AuthProvider } from "./AuthContext"; // <-- 1. Import your provider
// import { useAuth, AuthProvider } from '../AuthContext';
// // import Home from "../pages/Home";
// // In src/components/Apps.js
// import Home from '../Home';
// import Dashboard from "../Dashboard";
// // ... import other components




// updated:

// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// // 1. CORRECT: This path goes UP to src/AuthContext.js
// import { useAuth, AuthProvider } from '../AuthContext'; 

// // --- THE FIX ---
// // Use './' to import from the SAME folder (src/components/)
// import { Home } from './Home';
// import { Dashboard } from './Dashboard';
// // ... import other components

// function App() {
//   return (
//     <BrowserRouter>
//       {/* 2. Wrap your entire router with the AuthProvider */}
//       <AuthProvider>
//         <Routes>
//           <Route path="/" element={<Home />}>
//             {/* Now, Dashboard and any component inside it (like Summary)
//               can successfully call useAuth() 
//             */}
//             <Route path="dashboard" element={<Dashboard />} />
//             {/* ... other routes ... */}
//           </Route>
//         </Routes>
//       </AuthProvider>
//     </BrowserRouter>
//   );
// }

// export default App;







// new updated:


// src/components/Apps.js

// import React from "react";
// import { Routes, Route } from "react-router-dom";

// // 1. All imports are from the SAME './' folder
// // In src/components/Apps.js

// import Home from './Home';
// import Dashboard from './Dashboard';
// // ... import other components

// // 2. We can REMOVE AuthProvider and BrowserRouter.
// //    They are now in index.js.

// function App() {
//   return (
//     <Routes>
//     <Route path="/*" element={<Home />} />
//       <Route path="/dashboard" element={<Dashboard />} /> 
//       {/* ... other routes ... */}
//     </Routes>
//   );
// }

// export default App;
