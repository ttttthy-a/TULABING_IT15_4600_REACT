import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import Login from "./components/Login/Login";
import Dashboard from "./components/Dashboard/Dashboard";



function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (userData) => {
    setCurrentUser(userData);
    setIsLoggedIn(true);
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
  };

  return (
    <>
      {isLoggedIn
        ? <Dashboard user={currentUser} onSignOut={handleSignOut} />
        : <Login onLogin={handleLogin} />
      }
    </>
  );
}

export default App
