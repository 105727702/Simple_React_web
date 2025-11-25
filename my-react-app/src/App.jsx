import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from "react-router-dom";
import './styles/index.css'; 
import NavBar from './components/MainNav.jsx';
import TapestryCardGroup from './components/TapestryCardgroup.jsx';
import AboutPage from './Pages/AboutPages.jsx';
import LibraryPage from './Pages/LibraryPages.jsx';
import LoginPages from './Pages/LoginPage/LoginPages.jsx';
import SignUpPages from './Pages/LoginPage/SignUpPages.jsx';
import ForgotPasswordPages from './Pages/LoginPage/ForgotPasswordPages.jsx';
import UploadPage from './Pages/UploadPage.jsx';


const HeroSection = ({ onArrowClick, fadeClass }) => (
  <section className={`heroSection fade-in${fadeClass ? " show" : ""}`}>
    <div className="heroContent">
      <h1 className="heroTitle">OUR MISSION</h1>
      <p className="heroDesc">
        CyArk is unlocking the power of 3D technology to make the world's cultural heritage accessible to new audiences and future generations.
      </p>
      <div className="center-con" onClick={onArrowClick} aria-label="Show cards">
        <div className="round">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  </section>
);

function App() {
  const [showCards, setShowCards] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [showHero, setShowHero] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setTimeout(() => setShowNav(true), 100);
    setTimeout(() => setShowHero(true), 400);
  }, []);

  useEffect(() => {
    if (location.pathname === "/") {
      setShowCards(false);
    }
  }, [location.pathname]);

  return (
    <div className="main-bg" style={{ minHeight: "100vh" }}>
      {!['/', '/signup', '/forgot-password'].includes(location.pathname) && (
        <div className={`fade-in${showNav ? " show" : ""}`}>
          <NavBar />
        </div>
      )}
      <Routes>
        <Route path="/" element={<LoginPages />} />
        <Route path="/signup" element={<SignUpPages />} />
        <Route path="/forgot-password" element={<ForgotPasswordPages />} />
        <Route
          path="/home"
          element={
            <div className="page-fade">
              <HeroSection onArrowClick={() => setShowCards(true)} fadeClass={showHero} />
              <TapestryCardGroup showCards={showCards} />
            </div>
          }
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/upload" element={<UploadPage />} />
      </Routes>
      {/* <Footer /> */}
    </div>
  );
}

export default App;
