import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { BrandingProvider } from './contexts/BrandingContext';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import BrandingConfig from './pages/BrandingConfig';
import AaveInterface from './pages/AaveInterface';
import Leaderboard from './pages/Leaderboard';
import ComparisonMicrosite from './pages/ComparisonMicrosite';
import Landing from './pages/Landing';

function App() {
  return (
    <BrandingProvider>
      <Router>
        <div className="min-h-screen bg-background">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/branding" element={<BrandingConfig />} />
              <Route path="/interface" element={<AaveInterface />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/comparison" element={<ComparisonMicrosite />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </BrandingProvider>
  );
}

export default App;