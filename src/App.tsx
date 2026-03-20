import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './components/pages/Home';
import { About } from './components/pages/About';
import { Programs } from './components/pages/Programs';
import { Trainers } from './components/pages/Trainers';
import { Testimonials } from './components/pages/Testimonials';
import { Auth } from './components/pages/Auth';
import { Dashboard } from './components/lms/Dashboard';
import { Blog } from './components/pages/Blog';
import { Careers } from './components/pages/Careers';

export default function App() {
  const [currentPage, setPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // For the dashboard, we don't render the standard Navbar/Footer layout
  if (currentPage === 'dashboard' && isLoggedIn) {
    return <Dashboard setIsLoggedIn={setIsLoggedIn} setPage={setPage} />;
  }

  // Guard for dashboard if not logged in
  if (currentPage === 'dashboard' && !isLoggedIn) {
    setPage('login');
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setPage={setPage} />;
      case 'about':
        return <About />;
      case 'programs':
        return <Programs />;
      case 'trainers':
        return <Trainers />;
      case 'testimonials':
        return <Testimonials />;
      case 'blog':
        return <Blog />;
      case 'careers':
        return <Careers />;
      case 'login':
        return <Auth setIsLoggedIn={setIsLoggedIn} setPage={setPage} />;
      default:
        return <Home setPage={setPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar 
        currentPage={currentPage} 
        setPage={setPage} 
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
      />
      <main>
        {renderPage()}
      </main>
      <Footer setPage={setPage} />
    </div>
  );
}
