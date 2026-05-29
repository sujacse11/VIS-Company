import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Blog from './pages/Blog';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import GetEstimate from './pages/GetEstimate';
import ReadySolutions from './pages/ReadySolutions';

// ScrollToTop component to ensure pages start at the top on navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
};

// Simple placeholder component for pages not yet fully implemented
const PlaceholderPage = ({ title }) => (
  <div className="min-h-screen bg-vis-beige flex flex-col pt-24">
    <Navbar />
    <main className="vis-container flex-grow flex flex-col items-center justify-center py-20 text-center">
      <h1 className="text-6xl font-extrabold text-vis-text mb-6">{title}</h1>
      <p className="text-vis-muted text-xl max-w-xl">
        This page is currently under development to match the premium design reference documents.
      </p>
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/get-estimate" element={<GetEstimate />} />
        <Route path="/ready-solutions" element={<ReadySolutions />} />
        
        {/* Placeholder Routes for navigation completeness */}
        <Route path="/privacy" element={<PlaceholderPage title="Privacy Policy" />} />
        <Route path="/terms" element={<PlaceholderPage title="Terms of Service" />} />
        <Route path="/cookies" element={<PlaceholderPage title="Cookie Policy" />} />
        
        {/* Default fallback */}
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
