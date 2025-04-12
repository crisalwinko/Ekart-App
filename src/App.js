import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
//import { BrowserRouter as Navigate } from 'react-router-dom';
import LoginPage from './pages/index';
import SignupPage from './pages/SignUp';

function App() {
  return (
    <Router>
      <Routes>
        {/* Define the routes */}
        <Route path="/Login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        {/* Redirect to /login by default */}
        <Route path="/" element={<LoginPage />} />
      </Routes>
    </Router>
  );
}

export default App;
