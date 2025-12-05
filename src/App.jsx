import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import GetStarted from "./components/GetStarted";
import AiChat from "./components/AiChat";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <Router>
      <div className={darkMode ? "dark" : ""}>
        <div className="bg-gray-100 dark:bg-gray-900 min-h-screen transition-colors duration-300">

          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <>
                    <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
                    <GetStarted />
                    <Footer />
                  </>
                </ProtectedRoute>
              }
            />

            <Route
              path="/ai"
              element={
                <ProtectedRoute>
                  <>
                    <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
                    <AiChat />
                    <Footer />
                  </>
                </ProtectedRoute>
              }
            />
          </Routes>

        </div>
      </div>
    </Router>
  );
}

export default App;
