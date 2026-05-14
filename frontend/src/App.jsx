import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import LandingPage from './pages/LandingPage';
import UrlScannerPage from './pages/UrlScannerPage';
import SocDashboardPage from './pages/SocDashboardPage';
import AboutPhishingPage from './pages/AboutPhishingPage';
import ContactPage from './pages/ContactPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="scanner" element={<UrlScannerPage />} />
          <Route path="dashboard" element={<SocDashboardPage />} />
          <Route path="about" element={<AboutPhishingPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
