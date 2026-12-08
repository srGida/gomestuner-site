import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DiagnosticPage from './pages/DiagnosticPage';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import SplashScreen from './components/SplashScreen';
import BackgroundAudio from './components/BackgroundAudio';

function App() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="app-container">
      <SplashScreen />
      <BackgroundAudio />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/diagnostico" element={<DiagnosticPage />} />
        </Routes>
      </main>
      <FloatingWhatsApp />
      {/* Footer only on non-fullpage pages */}
      {!isHome && <Footer />}
    </div>
  );
}

export default App;
