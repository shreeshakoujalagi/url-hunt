import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col relative text-white">
      {/* Cyber Background */}
      <div className="cyber-grid"></div>
      <div className="scan-line"></div>
      
      {/* Content */}
      <Navbar />
      <main className="flex-grow pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 relative">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
