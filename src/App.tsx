import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar/Navbar';
import { Footer } from './components/Footer/Footer';
import { HomePage } from './pages/Home/HomePage';
import { HostelDetailsPage } from './pages/HostelDetails/HostelDetailsPage';
import { ContactModal } from './components/ContactModal/ContactModal';

// Helper component to scroll to top or hash on route changes
const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace('#', ''));
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

// Layout wrapper to control whether agency navbar/footer render
const AppContent: React.FC = () => {
  const location = useLocation();
  const [isContactOpen, setIsContactOpen] = useState(false);

  // If viewing an individual hostel demo, the hostel detail page provides its own official property header and demo banner
  const isHostelDetailPage = location.pathname.startsWith('/hostels/');

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollManager />

      {/* Main Agency Navbar shown on agency pages */}
      {!isHostelDetailPage && (
        <Navbar onOpenContact={() => setIsContactOpen(true)} />
      )}

      {/* Page Routing */}
      <main className="flex-1">
        <Routes>
          <Route 
            path="/" 
            element={<HomePage onOpenContact={() => setIsContactOpen(true)} />} 
          />
          <Route 
            path="/hostels/:slug" 
            element={<HostelDetailsPage />} 
          />
          <Route 
            path="*" 
            element={<HomePage onOpenContact={() => setIsContactOpen(true)} />} 
          />
        </Routes>
      </main>

      {/* Main Agency Footer shown on agency pages */}
      {!isHostelDetailPage && <Footer />}

      {/* Contact & Consultation Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
};

export function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

